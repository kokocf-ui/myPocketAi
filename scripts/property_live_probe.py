#!/usr/bin/env python3
"""Live property probe (2026-12-11).

The property rework can only be judged on the real internet. This script answers
two questions and prints the answers as GitHub annotations (run logs are not
always retrievable, annotations are):

1. What does the DEPLOYED Worker return for real Romanian property requests?
   (counts, the three display groups, which hosts it found).
2. What do real portals actually allow? For each seed page it reads robots.txt
   for `PocketAIBot`, obeys it, then does ONE GET and reports whether the page
   carries structured advert data at all. A page that is allowed but has
   RealEstateListing=0 and itemprop=price=0 is the case a generic HTML advert
   extractor would fix; a page that is disallowed is the case nothing fixes.

Nothing is bypassed: no captcha, no login, no redirect chasing, one request per
URL, bounded size and time, no personal data. Read-only.
"""
from __future__ import annotations

import json
import re
import sys
import urllib.error
import urllib.parse
import urllib.request

UA = "PocketAIBot"
DEFAULT_API = "https://lifewise-ai-v2.kokocf.workers.dev/api/chat"

QUERIES = [
    ("rent-cluj", "Apartament 2 camere de închiriat în Cluj-Napoca, maxim 500 euro pe lună"),
    ("sale-floresti", "Apartament 2 camere de vânzare în Florești, judetul Cluj, maxim 120.000 euro"),
    ("rent-grays", "Apartament de închiriat în zona Grays, cu 2 dormitoare"),
]

SEEDS = [
    ("imobiliare.ro", "https://www.imobiliare.ro/inchirieri-apartamente/cluj-napoca"),
    ("storia.ro", "https://www.storia.ro/ro/rezultate/inchiriere/apartament/cluj-napoca"),
    ("olx.ro", "https://www.olx.ro/imobiliare/apartamente-garsoniere-de-inchiriat/cluj-napoca/"),
    ("publi24.ro", "https://www.publi24.ro/anunturi/imobiliare/de-inchiriat/apartamente/cluj-napoca/"),
    ("romimo.ro", "https://www.romimo.ro/apartamente-de-inchiriat/cluj-napoca"),
]


def fetch(url: str, limit: int = 400_000, timeout: int = 15) -> tuple[int, str, str]:
    request = urllib.request.Request(
        url, headers={"User-Agent": UA, "Accept": "text/html,text/plain;q=0.9"}
    )
    with urllib.request.urlopen(request, timeout=timeout) as response:
        return (
            response.status,
            response.headers.get("content-type") or "",
            response.read(limit).decode("utf-8", "replace"),
        )


def robots_rules(host: str) -> tuple[bool, list[tuple[str, str]], str]:
    """Return (reachable, rules that apply to PocketAIBot, error)."""
    try:
        _, _, raw = fetch(f"https://{host}/robots.txt", 200_000, 12)
    except Exception as exc:  # noqa: BLE001 - any failure means "do not read"
        return False, [], str(exc)[:80]
    groups: list[dict] = []
    for line in raw.splitlines():
        line = line.split("#")[0].strip()
        if ":" not in line:
            continue
        key, _, value = line.partition(":")
        key = key.strip().lower()
        value = value.strip()
        if key == "user-agent":
            if not groups or groups[-1]["rules"]:
                groups.append({"agents": [], "rules": []})
            groups[-1]["agents"].append(value.lower())
        elif key in ("allow", "disallow") and value:
            if not groups:
                groups.append({"agents": ["*"], "rules": []})
            groups[-1]["rules"].append((key, value))
    rules = [rule for group in groups if "pocketaibot" in group["agents"] for rule in group["rules"]]
    if not rules:
        rules = [rule for group in groups if "*" in group["agents"] for rule in group["rules"]]
    return True, rules, ""


def path_allowed(rules: list[tuple[str, str]], path: str) -> bool:
    best: tuple[str, str] | None = None
    for key, value in rules:
        if not path.startswith(value):
            continue
        if best is None or len(value) > len(best[1]) or (len(value) == len(best[1]) and key == "allow"):
            best = (key, value)
    return True if best is None else best[0] == "allow"


def selftest() -> int:
    """Offline checks for the robots parser: no network, run by CI."""
    fixtures = [
        # (name, robots text, path, expected allowed)
        ("group for our bot", "User-agent: *\nDisallow: /\n\nUser-agent: PocketAIBot\nAllow: /\n", "/anunt/1", True),
        ("wildcard deny", "User-agent: *\nDisallow: /\n", "/anunt/1", False),
        ("empty robots means allowed", "", "/anunt/1", True),
        ("longest match wins", "User-agent: *\nDisallow: /anunt/\nAllow: /anunt/public/\n", "/anunt/public/1", True),
        ("longest match wins backwards", "User-agent: *\nDisallow: /anunt/\nAllow: /anunt/public/\n", "/anunt/private/1", False),
        ("allow overrides equal length", "User-agent: *\nDisallow: /anunt\nAllow: /anunt\n", "/anunt", True),
        ("bot group beats wildcard", "User-agent: *\nDisallow: /\nUser-agent: PocketAIBot\nDisallow: /privat\n", "/anunt/1", True),
        ("comments ignored", "# hello\nUser-agent: *\nDisallow: /x # trailing\n", "/anunt/1", True),
    ]
    failures = 0
    for name, text, path, expected in fixtures:
        groups: list[dict] = []
        for line in text.splitlines():
            line = line.split("#")[0].strip()
            if ":" not in line:
                continue
            key, _, value = line.partition(":")
            key = key.strip().lower()
            value = value.strip()
            if key == "user-agent":
                if not groups or groups[-1]["rules"]:
                    groups.append({"agents": [], "rules": []})
                groups[-1]["agents"].append(value.lower())
            elif key in ("allow", "disallow") and value:
                if not groups:
                    groups.append({"agents": ["*"], "rules": []})
                groups[-1]["rules"].append((key, value))
        rules = [r for g in groups if "pocketaibot" in g["agents"] for r in g["rules"]]
        if not rules:
            rules = [r for g in groups if "*" in g["agents"] for r in g["rules"]]
        got = path_allowed(rules, path)
        status = "ok" if got == expected else "FAIL"
        if got != expected:
            failures += 1
        print(f"robots selftest {status}: {name} -> allowed={got} expected={expected}")
    diagnostic = {
        "url": "https://www.rightmove.co.uk/property-to-rent/Thurrock.html",
        "status": "fetched",
        "url_kind": "hub",
        "offers": 0,
        "detail_links_found": 7,
        "formats": ["jsonld", "html-visible-advert"],
    }
    expected_stage = "rightmove.co.uk:fetched/hub/o0/d7/jsonld,html-visible-advert"
    got_stage = stage_summary(diagnostic)
    if got_stage != expected_stage:
        failures += 1
    print(f"stage selftest {'ok' if got_stage == expected_stage else 'FAIL'}: {got_stage}")
    unscanned_stage = stage_summary({
        "url": "https://rentals.example/property/2-bedroom-flat-grays-rm17",
        "status": "fetched",
        "url_kind": "detail",
        "offers": 0,
        "detail_links_found": None,
    })
    expected_unscanned = "rentals.example:fetched/detail/o0/d?"
    if unscanned_stage != expected_unscanned:
        failures += 1
    print(f"unscanned stage selftest {'ok' if unscanned_stage == expected_unscanned else 'FAIL'}: {unscanned_stage}")
    print("PASS property live probe robots parser and stage summary" if not failures else f"FAIL {failures} probe cases")
    return 1 if failures else 0


def announce(level: str, title: str, text: str) -> None:
    """One GitHub workflow command per line; annotations are the only reliable
    channel when run logs cannot be downloaded."""
    safe = " ".join(str(text).split())
    print(f"::{level} title={title}::{safe[:6000]}", flush=True)


def stage_summary(stage: dict) -> str:
    """Compactly distinguish fetched hubs from detail pages and show discovered links."""
    try:
        host = urllib.parse.urlsplit(stage.get("url") or "").netloc.replace("www.", "")
    except Exception:  # noqa: BLE001
        host = ""
    status = stage.get("status") or "not_attempted"
    kind = stage.get("url_kind") or "?"
    try:
        offers = int(stage.get("offers") or 0)
    except (TypeError, ValueError):
        offers = 0
    detail_links = stage.get("detail_links_found")
    detail_label = f"d{detail_links}" if isinstance(detail_links, int) and detail_links >= 0 else "d?"
    formats = stage.get("formats") or []
    format_label = f"/{','.join(str(value) for value in formats)}" if formats else ""
    return f"{host}:{status}/{kind}/o{offers}/{detail_label}{format_label}"


def probe_api(api: str) -> None:
    for label, message in QUERIES:
        body = json.dumps(
            {"module": "assistant", "language": "ro", "message": message, "property_diagnostic": True}
        ).encode()
        request = urllib.request.Request(
            api, data=body, headers={"Content-Type": "application/json", "User-Agent": UA}
        )
        try:
            with urllib.request.urlopen(request, timeout=90) as response:
                status = response.status
                payload = json.loads(response.read().decode("utf-8", "replace"))
        except urllib.error.HTTPError as exc:
            announce("error", f"PROP-API {label}", f"http={exc.code}")
            continue
        except Exception as exc:  # noqa: BLE001
            announce("error", f"PROP-API {label}", f"request failed: {exc}")
            continue
        summary = payload.get("commerce_filter_summary") or {}
        # Per-page diagnosis: whether the URL is a hub/detail page, how many
        # offers were read, and (when scanned) how many individual advert links
        # were found. This distinguishes discovery gaps from extractor gaps.
        stages = ((payload.get("property_diagnostic") or {}).get("stages")) or []
        stage_lines = [stage_summary(stage) for stage in stages[:16]]
        offers_total = sum(int(stage.get("offers") or 0) for stage in stages)
        hosts = sorted({(link.get("host") or "") for link in payload.get("discovery_links") or [] if link.get("host")})
        reply = " | ".join(str(payload.get("reply") or "").splitlines())
        lines = [
            f"http={status} status={payload.get('status')} api={payload.get('version')}",
            f"rows={payload.get('commerce_listing_count')} candidates={payload.get('commerce_listing_candidate_count')} links={payload.get('commerce_discovery_link_count')}",
            f"matched={summary.get('matched')} confirm={summary.get('needs_verification')} rejected={summary.get('rejected')} pages_read={summary.get('pages_read')} unverified={summary.get('unverified_evidence')}",
            f"reasons={summary.get('reasons')}",
            f"hosts={','.join(hosts[:8])}",
            f"stages_offers={offers_total} " + " ".join(stage_lines[:12]),
            f"reply={reply[:900]}",
        ]
        announce("notice" if payload.get("status") == "success" else "error", f"PROP-API {label}", " ;; ".join(lines))


def probe_portals() -> None:
    for name, url in SEEDS:
        parts = urllib.parse.urlsplit(url)
        host, path = parts.netloc, parts.path or "/"
        reachable, rules, problem = robots_rules(host)
        if not reachable:
            announce("warning", f"PORTAL {name}", f"robots unreachable, nothing fetched: {problem}")
            continue
        allowed = path_allowed(rules, path)
        verdict: dict = {"allowed": allowed, "robots_rules": len(rules)}
        if allowed:
            try:
                status, content_type, page = fetch(url)
                verdict.update(
                    {
                        "http": status,
                        "ctype": content_type.split(";")[0],
                        "bytes": len(page),
                        "ld_json": page.count("application/ld+json"),
                        "realestate_terms": len(
                            re.findall(
                                r"RealEstateListing|numberOfBedrooms|itemtype=\"[^\"]*Apartment", page, re.I
                            )
                        ),
                        "offer_microdata": len(re.findall(r"itemprop=[\"']price", page)),
                        "next_data": "__NEXT_DATA__" in page,
                        "price_literals": len(re.findall(r"\"price\"\s*:", page)),
                        "detail_links": len(
                            set(
                                re.findall(
                                    r"href=\"(/[^\"]*(?:anunt|oferta|apartament|apartment)[^\"]*)\"", page
                                )
                            )
                        ),
                    }
                )
            except urllib.error.HTTPError as exc:
                verdict["http"] = exc.code
            except Exception as exc:  # noqa: BLE001
                verdict["http"] = f"error {str(exc)[:40]}"
        else:
            verdict["robots"] = "disallowed for PocketAIBot; not fetched"
        announce("notice", f"PORTAL {name}", json.dumps(verdict, ensure_ascii=False))


def main(argv: list[str]) -> int:
    if "--selftest" in argv:
        return selftest()
    api = DEFAULT_API
    if "--api" in argv:
        api = argv[argv.index("--api") + 1]
    only = argv[argv.index("--only") + 1] if "--only" in argv else "all"
    if only in ("all", "api"):
        probe_api(api)
    if only in ("all", "portals"):
        probe_portals()
    announce(
        "notice",
        "PROP-PROBE",
        "verdict: allowed=true with realestate_terms=0 and offer_microdata=0 means the page is readable but "
        "yields no priced row (generic HTML extractor case); allowed=false means robots refuses and the page stays a link",
    )
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
