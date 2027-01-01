"""Cross-check the publication plan against keyword evidence and release content."""

import csv
import json
import re
import unicodedata
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
SEO = ROOT / "docs" / "seo"
SRC = ROOT / "web" / "src"
ARTICLES = SRC / "content" / "articles"


def rows(name):
    with (SEO / name).open(encoding="utf-8-sig", newline="") as f:
        return list(csv.DictReader(f, strict=True))


def require(condition, message):
    if not condition:
        raise SystemExit(message)


def normalize(text):
    text = unicodedata.normalize("NFD", text.lower().replace("đ", "d"))
    return " ".join(re.findall("[a-z0-9]+", "".join(c for c in text if not unicodedata.combining(c))))


def links(value):
    return set(value.split(";")) if value else set()


plan = rows("LO-TRINH-50-BAI-DOT-1.csv")
evidence = rows("TU-KHOA-VN-2026-12-31.csv")
metrics = {r["keyword"]: r for r in evidence}
require(len(metrics) == len(evidence), "Duplicate evidence keyword")
require(len(plan) == 54 and sum(r["article_role"] == "tool" for r in plan) == 4,
        "Expected 50 articles and 4 tools")
for field in ("order", "id", "slug", "url", "primary_keyword"):
    keys = {normalize(r[field]) for r in plan}
    require(len(keys) == len(plan) and "" not in keys, f"Duplicate or missing {field}")

registry = (SRC / "data" / "clusters.ts").read_text(encoding="utf-8")
clusters = {
    key: (pillar, json.loads(domains))
    for key, pillar, domains in re.findall(
        r'id:\s*"([^"]+)",\s*pillarSlug:\s*"([^"]+)",\s*stage:\s*"\d+",\s*domains:\s*(\[[^\]]+\])',
        registry,
    )
}
taxonomy = json.loads((ROOT / "docs/research-v0.1/taxonomy-v0.1.json").read_text(encoding="utf-8-sig"))
topics = {c["id"] for d in taxonomy["domains"] for c in d["children"]}
require(set(clusters) == {r["cluster_id"] for r in plan} and len(clusters) == 18, "Cluster coverage mismatch")
require({r["domain_id"][:3] for r in plan} == {d["id"] for d in taxonomy["domains"]},
        "Missing knowledge domain")
by_slug = {r["slug"]: r for r in plan}
active = {s: r for s, r in by_slug.items() if r["status"] != "retired_tool"}
included = {s for s, r in active.items() if r["status"].startswith("release_")}
article_slugs = {p.stem for p in ARTICLES.glob("*.mdx")}
cong_cu_dir = SRC / "app" / "cong-cu"
tool_slugs = {p.parent.name for p in cong_cu_dir.glob("*/page.tsx")} if cong_cu_dir.exists() else set()
require(article_slugs == {s for s in included if active[s]["article_role"] != "tool"},
        "Article files differ from the release plan")
require(tool_slugs == {s for s in included if active[s]["article_role"] == "tool"},
        "Tool pages differ from the release plan")
graph = {s: links(r["internal_links_to"]) for s, r in active.items()}
required_links = {s: targets.copy() for s, targets in graph.items()}

for slug, r in active.items():
    tool = r["article_role"] == "tool"
    prefix = "/cong-cu/" if tool else "/bai-viet/"
    require(r["url"] == f"{prefix}{slug}/", f"{slug}: URL mismatch")
    pillar, domains = clusters[r["cluster_id"]]
    require(r["pillar_slug"] == pillar and r["domain_id"] in topics and r["domain_id"][:3] in domains,
            f"{slug}: taxonomy mismatch")
    metric = metrics.get(r["primary_keyword"])
    require(metric and metric["roadmap_id"] == r["id"], f"{slug}: missing keyword record")
    for k, v in (("monthly_volume_vn", "volume_vn"), ("kd_vn", "kd_vn"), ("metric_source", "source")):
        require(r[k] == metric[v], f"{slug}: {k} differs from exact query evidence")
    require(not r["monthly_volume_vn"] or r["metric_source"], f"{slug}: missing source")
    backfill = links(r["add_links_from"])
    require(len(required_links[slug]) >= 2, f"{slug}: missing contextual links")
    for other in required_links[slug] | backfill:
        require(other in active and other != slug, f"{slug}: bad link to {other}")
        require(active[other]["priority"] <= r["priority"], f"{slug}: depends on later wave {other}")
        require(slug not in included or other in included, f"{slug}: release links to planned page")
    for source in backfill:
        graph[source].add(slug)

    if slug in included:
        path = SRC / "app" / "cong-cu" / slug / "page.tsx" if tool else ARTICLES / f"{slug}.mdx"
        content = path.read_text(encoding="utf-8")
        if not tool:
            front, content = content.split("---", 2)[1:]
            fields = dict(re.findall(r'^([a-zA-Z]+): "([^"]+)"$', front, re.M))
            for mdx, col in (("primaryKeyword", "primary_keyword"), ("clusterId", "cluster_id"),
                             ("primaryTopic", "domain_id"), ("searchIntent", "search_intent"),
                             ("articleRole", "article_role"), ("pillarSlug", "pillar_slug")):
                require(fields.get(mdx) == r[col], f"{slug}: frontmatter differs on {mdx}")
        for target in required_links[slug]:
            require(active[target]["url"] in content, f"{slug}: missing contextual link to {target}")

for slug, r in active.items():
    require(any(slug in targets for targets in graph.values()), f"{slug}: no incoming link")
    parent = r["hub_parent_slug"]
    require(parent or r["article_role"] == "hub", f"{slug}: missing parent")
    if parent:
        require(parent in graph and active[parent]["article_role"] == "hub"
                and slug in graph[parent] and parent in graph[slug], f"{slug}: check both hub links")

print(f"Plan OK: {len(active)} active entries ({len(plan) - len(active)} retired tools), {len(included)} included, {len(metrics)} queries, "
      f"{len(clusters)} clusters, {len(taxonomy['domains'])} domains, "
      f"{sum(bool(r['monthly_volume_vn']) for r in plan)} volumes, "
      f"{sum(bool(r['kd_vn']) for r in plan)} difficulty scores.")
