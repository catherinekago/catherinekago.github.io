#!/usr/bin/env python3
"""
Weekly Portfolio Analytics Email Digest
Fetches cookieless stats from GoatCounter's JSON API (/api/v0),
renders two Retina matplotlib charts in the portfolio palette,
and sends a responsive HTML email via Gmail SMTP.
"""

import os
import io
import time
import base64
import smtplib
import datetime as dt
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from email.mime.image import MIMEImage

import requests
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Patch
import numpy as np

SITE_CODE = os.environ.get("GOATCOUNTER_SITE", "catherinekago").strip()
API_BASE = f"https://{SITE_CODE}.goatcounter.com/api/v0"
API_TOKEN = os.environ["GOATCOUNTER_TOKEN"].strip()
RESEND_API_KEY = os.environ.get("RESEND_API_KEY", "").strip()
GMAIL_USER = os.environ.get("GMAIL_ADDRESS", "").strip()
GMAIL_PASS = os.environ.get("GMAIL_APP_PASSWORD", "").strip()
RECIPIENT = (os.environ.get("DIGEST_RECIPIENT") or GMAIL_USER).strip()

BURGUNDY = "#8C234B"
SLATE_DARK = "#252B33"
SLATE_MUTED = "#64748B"
SLATE_BAR = "#CBD5E1"
SLATE_PAGE = "#475569"
GRID_COLOR = "#E7EBF0"

PATH_LABELS = {
    "/": ("Home", False),
    "/data-collection": ("Supply-Network Platform", True),
    "/AI-matching": ("AI-Assisted Matching", True),
    "/gaze-visual-impairment": ("Accessible Eye Contact VR", True),
    "/surveye": ("SurvEye", True),
    "/cp-you": ("ClimatePartner YOU", True),
    "/about": ("About & CV", False),
    "/publications": ("Publications", False),
    "/contact": ("Contact", False),
    "/legal": ("Legal & Privacy", False),
}


def gc_get(endpoint, params=None, allow_404=False):
    headers = {
        "Authorization": f"Bearer {API_TOKEN}",
        "Content-Type": "application/json",
    }
    for attempt in range(4):
        time.sleep(0.35)
        resp = requests.get(f"{API_BASE}/{endpoint}", headers=headers, params=params, timeout=30)
        if resp.status_code == 429 and attempt < 3:
            reset = int(resp.headers.get("X-Rate-Limit-Reset", "2"))
            time.sleep(max(reset, 1) + 0.5)
            continue
        if resp.status_code == 404 and allow_404:
            return {}
        if not resp.ok:
            print(f"GoatCounter API error on {endpoint}: HTTP {resp.status_code} - {resp.text[:200]}")
            resp.raise_for_status()
        return resp.json()
    resp.raise_for_status()


def iso_utc(d):
    return d.strftime("%Y-%m-%dT%H:%M:%SZ")


def fetch_window_total(start_dt, end_dt):
    data = gc_get("stats/total", {"start": iso_utc(start_dt), "end": iso_utc(end_dt)}, allow_404=True)
    return int(data.get("total", 0))


def fetch_hits(start_dt, end_dt):
    data = gc_get("stats/hits", {"start": iso_utc(start_dt), "end": iso_utc(end_dt), "limit": 50}, allow_404=True)
    return data.get("hits", [])


def fetch_locations(start_dt, end_dt):
    data = gc_get("stats/locations", {"start": iso_utc(start_dt), "end": iso_utc(end_dt), "limit": 20}, allow_404=True)
    return data.get("stats", [])


def fetch_referrers(start_dt, end_dt):
    data = gc_get("stats/toprefs", {"start": iso_utc(start_dt), "end": iso_utc(end_dt), "limit": 10}, allow_404=True)
    return data.get("stats", [])


def make_quarterly_chart(week_labels, week_counts):
    fig, ax = plt.subplots(figsize=(6.2, 2.55), dpi=220)
    fig.patch.set_facecolor("#FFFFFF")
    ax.set_facecolor("#FFFFFF")

    counts = week_counts
    avg = float(np.mean(counts[:-1])) if len(counts) > 1 else 0.0
    colors = [SLATE_BAR] * (len(counts) - 1) + [BURGUNDY]
    x = np.arange(len(counts))
    ax.bar(x, counts, width=0.62, color=colors, zorder=3)

    ymax = max(max(counts), 5)
    if avg > 0:
        ax.axhline(avg, color="#94A3B8", linestyle="--", linewidth=1.1, zorder=2)
        ax.text(
            0.02, avg + ymax * 0.04, f"12-wk avg: {avg:.0f}",
            fontsize=9.5, color=SLATE_MUTED, fontweight="medium", va="bottom",
        )

    ax.text(
        x[-1], counts[-1] + ymax * 0.04, f"{counts[-1]}",
        ha="center", va="bottom", fontsize=11.5, fontweight="bold", color=BURGUNDY,
    )
    if len(counts) >= 2 and counts[-2] > 0:
        ax.text(
            x[-2], counts[-2] + ymax * 0.04, f"{counts[-2]}",
            ha="center", va="bottom", fontsize=9.8, color=SLATE_MUTED,
        )

    tick_indices = [0, 3, 6, 9, len(counts) - 1]
    tick_indices = sorted(set(i for i in tick_indices if 0 <= i < len(counts)))
    ax.set_xticks(tick_indices)
    ax.set_xticklabels([week_labels[i] for i in tick_indices], fontsize=10, color=SLATE_MUTED)
    ax.get_xticklabels()[-1].set_color(BURGUNDY)
    ax.get_xticklabels()[-1].set_fontweight("bold")

    ax.set_ylim(0, ymax * 1.24)
    ax.yaxis.set_visible(False)
    ax.grid(axis="y", color=GRID_COLOR, linewidth=0.7, zorder=1)
    for spine in ["top", "right", "left"]:
        ax.spines[spine].set_visible(False)
    ax.spines["bottom"].set_color(GRID_COLOR)
    ax.tick_params(axis="x", length=0, pad=8)

    plt.tight_layout(pad=0.6)
    buf = io.BytesIO()
    fig.savefig(buf, format="png", dpi=220, facecolor="#FFFFFF")
    plt.close(fig)
    return buf.getvalue()


def make_pages_chart(page_rows):
    """page_rows: list of (label, count, is_case_study) sorted descending."""
    if not page_rows:
        return None
    items = page_rows[:7][::-1]
    labels = [i[0] for i in items]
    vals = [i[1] for i in items]
    colors = [BURGUNDY if i[2] else SLATE_PAGE for i in items]

    n = len(items)
    # Keep a fixed bar thickness (~0.22 in) matching the quarterly chart, even with 1–2 items
    slot_h = 0.42
    min_slots = max(n, 3)
    fig_h = min_slots * slot_h + 0.55
    fig, ax = plt.subplots(figsize=(6.2, fig_h), dpi=220)
    fig.patch.set_facecolor("#FFFFFF")
    ax.set_facecolor("#FFFFFF")

    # Anchor bars cleanly from the top when fewer than 3 items exist
    offset = min_slots - n
    y = np.arange(n) + offset
    ax.barh(y, vals, height=0.52, color=colors, zorder=3)

    vmax = max(max(vals), 1)
    for yi, v, is_cs in zip(y, vals, [i[2] for i in items]):
        ax.text(
            v + vmax * 0.03, yi, str(v),
            va="center", ha="left", fontsize=10.2,
            fontweight="bold" if is_cs else "normal",
            color=SLATE_DARK,
        )

    ax.set_yticks(y)
    ax.set_yticklabels(labels, fontsize=10.2, color=SLATE_DARK)
    ax.set_ylim(-0.55, min_slots - 0.45)
    ax.set_xlim(0, vmax * 1.18)
    ax.xaxis.set_visible(False)
    for spine in ["top", "right", "bottom"]:
        ax.spines[spine].set_visible(False)
    ax.spines["left"].set_color(GRID_COLOR)
    ax.tick_params(axis="y", length=0, pad=9)

    legend_handles = [
        Patch(facecolor=BURGUNDY, label="Case study"),
        Patch(facecolor=SLATE_PAGE, label="Core page"),
    ]
    ax.legend(
        handles=legend_handles,
        loc="upper right",
        bbox_to_anchor=(1.0, 1.18),
        frameon=False,
        fontsize=9.2,
        ncol=2,
        handlelength=1.1,
        columnspacing=1.0,
    )

    plt.tight_layout(pad=0.6)
    buf = io.BytesIO()
    fig.savefig(buf, format="png", dpi=220, facecolor="#FFFFFF")
    plt.close(fig)
    return buf.getvalue()


def format_delta(curr, prev, as_pct=False):
    if prev < 3 and as_pct:
        if curr == 0:
            return ("No visits yet", "#525860", "#F3F5F7")
        return ("New activity", "#0F6E59", "#E6F5F0")
    diff = curr - prev
    if as_pct and prev > 0:
        pct = round((diff / prev) * 100)
        if pct > 0:
            return (f"+{pct}% vs prev wk", "#0F6E59", "#E6F5F0")
        elif pct < 0:
            return (f"{pct}% vs prev wk", "#525860", "#F3F5F7")
        return ("Flat vs prev wk", "#525860", "#F3F5F7")
    if diff > 0:
        return (f"+{diff} vs prev wk", "#0F6E59", "#E6F5F0")
    elif diff < 0:
        return (f"{diff} vs prev wk", "#525860", "#F3F5F7")
    return ("Same as prev wk", "#525860", "#F3F5F7")


def build_summary_sentence(curr_visits, prev_visits, top_page_name, top_location):
    if curr_visits == 0:
        return "Quiet week with <strong>0 recorded visits</strong> on your portfolio."
    if prev_visits >= 3:
        pct = round(((curr_visits - prev_visits) / prev_visits) * 100)
        if pct >= 15:
            lead = f"<strong>Traffic jumped {pct}% this week</strong> ({curr_visits} visits)"
        elif pct <= -15:
            lead = f"<strong>Traffic dipped {abs(pct)}% this week</strong> ({curr_visits} visits)"
        else:
            lead = f"<strong>Steady week with {curr_visits} visits</strong>"
    else:
        lead = f"<strong>{curr_visits} visits recorded this week</strong>"

    extras = []
    if top_page_name:
        extras.append(f"<strong>{top_page_name}</strong>")
    if top_location:
        extras.append(f"visitors from <strong>{top_location}</strong>")

    if extras:
        return f"{lead}, led by {' and '.join(extras)}."
    return f"{lead}."


def build_html(date_range, summary_html, kpis, has_pages_chart, regions, referrers):
    card_style = (
        "background:#FFFFFF;border-radius:12px;border:1px solid #E2E8F0;"
        "box-shadow:0 4px 14px rgba(37,43,51,0.06);"
    )

    def section_eyebrow(label):
        return f"""
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:12px;">
          <tr>
            <td width="34" style="vertical-align:middle;">
              <div style="width:34px;height:1.5px;background:#252B33;font-size:0;line-height:0;">&nbsp;</div>
            </td>
            <td style="padding-left:10px;vertical-align:middle;font-size:11.5px;font-weight:500;letter-spacing:0.11em;text-transform:uppercase;color:#252B33;">
              {label}
            </td>
          </tr>
        </table>"""

    def rows_html(rows, bar_color, empty_msg):
        if not rows:
            return f'<div style="font-size:13px;color:#64748B;">{empty_msg}</div>'
        out = []
        for label, count, pct in rows:
            out.append(f"""
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:10px;">
              <tr>
                <td style="font-size:13px;color:#252B33;padding-bottom:4px;">{label}</td>
                <td align="right" style="font-size:13px;font-weight:600;color:#252B33;padding-bottom:4px;white-space:nowrap;">
                  {count} <span style="font-weight:400;color:#64748B;">({pct}%)</span>
                </td>
              </tr>
              <tr>
                <td colspan="2">
                  <div style="width:100%;height:6px;background:#EEF1F5;border-radius:999px;overflow:hidden;">
                    <div style="width:{max(pct, 2)}%;height:6px;background:{bar_color};border-radius:999px;"></div>
                  </div>
                </td>
              </tr>
            </table>""")
        return "".join(out)

    def kpi_box(k):
        label, val, badge, val_col, badge_col, badge_bg = k
        return f"""
        <div style="{card_style}padding:14px;">
          <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.06em;color:#525860;">{label}</div>
          <div style="font-size:24px;font-weight:700;color:{val_col};margin-top:4px;line-height:1.15;">{val}</div>
          <div style="display:inline-block;margin-top:7px;font-size:11px;font-weight:500;color:{badge_col};background:{badge_bg};padding:2px 7px;border-radius:6px;white-space:nowrap;">{badge}</div>
        </div>"""

    pages_card = ""
    if has_pages_chart:
        pages_card = f"""
        <div style="{card_style}padding:22px;margin-bottom:14px;">
          {section_eyebrow("Top case studies & pages")}
          <img src="cid:pages_chart" alt="Top case studies and pages" style="width:100%;height:auto;display:block;" />
        </div>"""

    return f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <style>
    @media only screen and (max-width: 540px) {{
      .kpi-cell {{ display: block !important; width: 100% !important; padding: 0 0 10px 0 !important; }}
      .split-cell {{ display: block !important; width: 100% !important; padding: 0 0 18px 0 !important; }}
      .outer-pad {{ padding: 14px !important; }}
    }}
  </style>
</head>
<body style="margin:0;padding:0;background:#F3F5F7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#252B33;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#F3F5F7;">
    <tr>
      <td align="center" class="outer-pad" style="padding:24px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;text-align:left;">
          <tr>
            <td>
              <!-- Header Card -->
              <div style="{card_style}padding:22px;margin-bottom:14px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:14px;">
                  <tr>
                    <td width="34" style="vertical-align:middle;">
                      <div style="width:32px;height:32px;border-radius:8px;background:#8C234B;color:#FFFFFF;font-weight:700;font-size:13px;line-height:32px;text-align:center;">KS</div>
                    </td>
                    <td style="padding-left:10px;vertical-align:middle;">
                      <div style="font-size:20px;font-weight:700;color:#252B33;line-height:1.2;">Portfolio Weekly Digest</div>
                      <div style="font-size:12px;color:#525860;margin-top:2px;">{date_range} · {SITE_CODE}.github.io</div>
                    </td>
                  </tr>
                </table>
                <div style="background:#FDF4F7;border-left:3.5px solid #8C234B;border-radius:0 8px 8px 0;padding:12px 14px;font-size:14px;line-height:1.5;color:#252B33;">
                  {summary_html}
                </div>
              </div>

              <!-- 4-KPI Strip -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:14px;">
                <tr>
                  <td class="kpi-cell" width="25%" style="padding-right:6px;vertical-align:top;">{kpi_box(kpis[0])}</td>
                  <td class="kpi-cell" width="25%" style="padding:0 4px;vertical-align:top;">{kpi_box(kpis[1])}</td>
                  <td class="kpi-cell" width="25%" style="padding:0 4px;vertical-align:top;">{kpi_box(kpis[2])}</td>
                  <td class="kpi-cell" width="25%" style="padding-left:6px;vertical-align:top;">{kpi_box(kpis[3])}</td>
                </tr>
              </table>

              <!-- Chart 1: Quarterly Momentum -->
              <div style="{card_style}padding:22px;margin-bottom:14px;">
                {section_eyebrow("Quarterly momentum (12 weeks)")}
                <img src="cid:quarterly_chart" alt="12-week portfolio visits chart" style="width:100%;height:auto;display:block;" />
              </div>

              <!-- Chart 2: Top Pages -->
              {pages_card}

              <!-- Regions & Sources -->
              <div style="{card_style}padding:22px;margin-bottom:18px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td class="split-cell" width="50%" style="padding-right:14px;vertical-align:top;">
                      {section_eyebrow("Visits by region")}
                      {rows_html(regions, "#8C234B", "No location data this week.")}
                    </td>
                    <td class="split-cell" width="50%" style="padding-left:14px;vertical-align:top;">
                      {section_eyebrow("Traffic sources")}
                      {rows_html(referrers, "#475569", "No referrer data this week.")}
                    </td>
                  </tr>
                </table>
              </div>

              <!-- Footer CTA -->
              <div style="text-align:center;padding:6px 0 4px;">
                <a href="https://{SITE_CODE}.goatcounter.com/" style="display:inline-block;background:transparent;color:#252B33;border:1.5px solid #252B33;text-decoration:none;font-size:13.5px;font-weight:500;padding:10px 22px;border-radius:999px;">
                  Open live GoatCounter dashboard &#8599;
                </a>
                <div style="font-size:11.5px;color:#525860;margin-top:12px;">
                  Cookieless aggregated analytics · Automated weekly summary via GitHub Actions
                </div>
              </div>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>"""


def main():
    now_utc = dt.datetime.now(dt.timezone.utc).replace(minute=0, second=0, microsecond=0)
    end_curr = now_utc
    start_curr = end_curr - dt.timedelta(days=7)
    start_prev = start_curr - dt.timedelta(days=7)

    # 1. Fetch 12 weekly buckets
    week_labels = []
    week_counts = []
    for w in range(11, -1, -1):
        w_end = end_curr - dt.timedelta(days=7 * w)
        w_start = w_end - dt.timedelta(days=7)
        week_labels.append(w_start.strftime("%b %-d"))
        week_counts.append(fetch_window_total(w_start, w_end))

    curr_visits = week_counts[-1]
    prev_visits = week_counts[-2] if len(week_counts) >= 2 else 0

    # 2. Fetch current & previous week hits to separate pages vs events
    curr_hits = fetch_hits(start_curr, end_curr)
    prev_hits = fetch_hits(start_prev, start_curr)

    def extract_event_count(hits, path_name):
        for h in hits:
            if h.get("path") == path_name:
                return int(h.get("count", 0))
        return 0

    cv_curr = extract_event_count(curr_hits, "/cv-download")
    cv_prev = extract_event_count(prev_hits, "/cv-download")
    unlock_curr = extract_event_count(curr_hits, "/case-study-unlocked")
    unlock_prev = extract_event_count(prev_hits, "/case-study-unlocked")

    # Build top pages & case studies (excluding custom events & root if other pages exist)
    page_rows = []
    for h in curr_hits:
        path = h.get("path", "")
        if h.get("event") or path in ("/cv-download", "/case-study-unlocked"):
            continue
        count = int(h.get("count", 0))
        if count <= 0:
            continue
        label, is_cs = PATH_LABELS.get(path, (path, False))
        page_rows.append((label, count, is_cs))
    page_rows.sort(key=lambda x: x[1], reverse=True)

    # 3. Fetch locations & US visits
    loc_stats = fetch_locations(start_curr, end_curr)
    us_visits = 0
    regions = []
    tot_loc = sum(int(s.get("count", 0)) for s in loc_stats) or 1
    for s in loc_stats:
        name = s.get("name") or s.get("id") or "Unknown"
        cnt = int(s.get("count", 0))
        if cnt <= 0:
            continue
        if name.lower() in ("united states", "us") or str(s.get("id", "")).upper().startswith("US"):
            us_visits += cnt
        regions.append((name, cnt, round((cnt / tot_loc) * 100)))
    regions = regions[:5]

    # 4. Fetch referrers
    ref_stats = fetch_referrers(start_curr, end_curr)
    referrers = []
    tot_ref = sum(int(s.get("count", 0)) for s in ref_stats) or 1
    for s in ref_stats:
        name = s.get("name") or "Direct / CV PDF"
        if name in ("(unknown)", ""):
            name = "Direct / CV PDF"
        cnt = int(s.get("count", 0))
        if cnt <= 0:
            continue
        referrers.append((name, cnt, round((cnt / tot_ref) * 100)))
    referrers = referrers[:5]

    # 5. Build KPI strip + summary sentence
    v_badge, v_col, v_bg = format_delta(curr_visits, prev_visits, as_pct=True)
    cv_badge, cv_col, cv_bg = format_delta(cv_curr, cv_prev, as_pct=False)
    ul_badge, ul_col, ul_bg = format_delta(unlock_curr, unlock_prev, as_pct=False)
    us_pct = round((us_visits / curr_visits) * 100) if curr_visits > 0 else 0

    kpis = [
        ("Visits (7d)", str(curr_visits), v_badge, SLATE_DARK, v_col, v_bg),
        ("US visits", str(us_visits), f"{us_pct}% of total", SLATE_DARK, SLATE_DARK, "#F3F5F7"),
        ("CV downloads", str(cv_curr), cv_badge, SLATE_DARK, cv_col, cv_bg),
        ("Unlocked", str(unlock_curr), ul_badge, BURGUNDY, ul_col, ul_bg),
    ]

    top_page_name = page_rows[0][0] if page_rows else None
    top_location = regions[0][0] if regions else None
    summary_html = build_summary_sentence(curr_visits, prev_visits, top_page_name, top_location)
    date_range = f"{start_curr.strftime('%b %-d')} – {end_curr.strftime('%b %-d, %Y')}"

    # 6. Render charts
    q_png = make_quarterly_chart(week_labels, week_counts)
    p_png = make_pages_chart(page_rows)

    html_body = build_html(
        date_range=date_range,
        summary_html=summary_html,
        kpis=kpis,
        has_pages_chart=p_png is not None,
        regions=regions,
        referrers=referrers,
    )

    # 7. Send via Resend (preferred: send-only API key) or Gmail SMTP fallback
    subject_delta = f" ({v_badge.split(' ')[0]})" if v_badge.startswith(("+", "-")) else ""
    subject = f"Portfolio Weekly: {curr_visits} visits{subject_delta}, {cv_curr} CV downloads · {start_curr.strftime('%b %-d')}–{end_curr.strftime('%b %-d')}"
    plain_text = (
        f"Portfolio Weekly Digest ({date_range})\n"
        f"Visits: {curr_visits} | US visits: {us_visits} | CV downloads: {cv_curr} | Unlocked: {unlock_curr}\n"
        f"Dashboard: https://{SITE_CODE}.goatcounter.com/\n"
    )

    if RESEND_API_KEY:
        attachments = [
            {
                "filename": "quarterly_chart.png",
                "content": base64.b64encode(q_png).decode("ascii"),
                "content_type": "image/png",
                "content_id": "quarterly_chart",
            }
        ]
        if p_png is not None:
            attachments.append(
                {
                    "filename": "pages_chart.png",
                    "content": base64.b64encode(p_png).decode("ascii"),
                    "content_type": "image/png",
                    "content_id": "pages_chart",
                }
            )
        resp = requests.post(
            "https://api.resend.com/emails",
            headers={
                "Authorization": f"Bearer {RESEND_API_KEY}",
                "Content-Type": "application/json",
            },
            json={
                "from": "Portfolio Digest <onboarding@resend.dev>",
                "to": [RECIPIENT],
                "subject": subject,
                "html": html_body,
                "text": plain_text,
                "attachments": attachments,
            },
            timeout=30,
        )
        resp.raise_for_status()
    else:
        msg = MIMEMultipart("related")
        msg["Subject"] = subject
        msg["From"] = f"Portfolio Digest <{GMAIL_USER}>"
        msg["To"] = RECIPIENT

        alt = MIMEMultipart("alternative")
        alt.attach(MIMEText(plain_text, "plain", "utf-8"))
        alt.attach(MIMEText(html_body, "html", "utf-8"))
        msg.attach(alt)

        img_q = MIMEImage(q_png, _subtype="png")
        img_q.add_header("Content-ID", "<quarterly_chart>")
        img_q.add_header("Content-Disposition", "inline", filename="quarterly_chart.png")
        msg.attach(img_q)

        if p_png is not None:
            img_p = MIMEImage(p_png, _subtype="png")
            img_p.add_header("Content-ID", "<pages_chart>")
            img_p.add_header("Content-Disposition", "inline", filename="pages_chart.png")
            msg.attach(img_p)

        with smtplib.SMTP_SSL("smtp.gmail.com", 465, timeout=30) as server:
            server.login(GMAIL_USER, GMAIL_PASS)
            server.sendmail(GMAIL_USER, [RECIPIENT], msg.as_string())

    print("Weekly digest sent successfully.")


if __name__ == "__main__":
    main()
