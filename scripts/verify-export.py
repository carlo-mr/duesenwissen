"""Check the actual static output, without starting a server or making requests."""
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

root = Path(sys.argv[1] if len(sys.argv) > 1 else '.preview/site')
mode = sys.argv[2] if len(sys.argv) > 2 else 'preview'
errors = []

class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids, self.links, self.resources, self.schemas = set(), [], [], []
        self.schema = None
        self.robots = None
        self.h1 = 0
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if 'id' in a: self.ids.add(a['id'])
        if tag == 'h1': self.h1 += 1
        if tag == 'a' and 'href' in a: self.links.append(a['href'])
        if tag in ['img', 'script', 'iframe'] and 'src' in a: self.resources.append(a['src'])
        if tag == 'link' and a.get('rel') in ['stylesheet', 'icon']: self.resources.append(a.get('href', ''))
        if tag == 'script' and a.get('type') == 'application/ld+json': self.schema = ''
        if tag == 'meta' and a.get('name') == 'robots': self.robots = a.get('content')
    def handle_data(self, data):
        if self.schema is not None: self.schema += data
    def handle_endtag(self, tag):
        if tag == 'script' and self.schema is not None:
            self.schemas.append(json.loads(self.schema))
            self.schema = None

pages = {}
for file in root.rglob('*.html'):
    parser = Page()
    parser.feed(file.read_text())
    pages[file] = parser
    if file.name != '404.html' and parser.h1 != 1: errors.append(f'{file}: expected exactly one h1')
    if mode == 'preview' and (not parser.robots or 'noindex' not in parser.robots): errors.append(f'{file}: local preview must be noindex')
    if mode == 'release' and file.name != '404.html' and ('Vorschau ·' in file.read_text() or 'Entwurf zur Prüfung' in file.read_text()): errors.append(f'{file}: draft marker in public build')

for file, page in pages.items():
    for link in page.links + page.resources:
        parts = urlsplit(link)
        if parts.scheme or parts.netloc:
            if link in page.resources: errors.append(f'{file}: remote resource {link}')
            continue
        target = root / unquote(parts.path.lstrip('/')) if parts.path.startswith('/') else file.parent / unquote(parts.path)
        if not parts.path: target = file
        if target.is_dir(): target /= 'index.html'
        if not target.is_file(): errors.append(f'{file}: missing {link}')
        elif parts.fragment and target in pages and unquote(parts.fragment) not in pages[target].ids: errors.append(f'{file}: missing anchor {link}')

for file in root.rglob('*'):
    if file.is_file() and any(part in ['editorial', '.local', 'rohmaterial', 'content', '_archiv'] for part in file.relative_to(root).parts): errors.append(f'Private path exported: {file}')
if mode == 'preview':
    if 'Disallow: /' not in (root / 'robots.txt').read_text(): errors.append('Preview robots must disallow crawling')
    if '<loc>' in (root / 'sitemap.xml').read_text(): errors.append('Preview sitemap must be empty')
else:
    if 'Allow: /' not in (root / 'robots.txt').read_text(): errors.append('Public robots must allow crawling')
    sitemap = (root / 'sitemap.xml').read_text()
    if '<loc>https://duesenwissen.de/</loc>' not in sitemap: errors.append('Public sitemap missing canonical origin')
    approval = json.loads(Path('editorial/release.json').read_text())
    expected = set(approval.get('approvedArticleIds', []))
    for article in Path('content/articles').glob('*.md'):
        raw = article.read_text()
        identity = re.search(r'^id: (.+)$', raw, re.M).group(1)
        slug = re.search(r'^slug: (.+)$', raw, re.M).group(1)
        kind = re.search(r'^kind: (.+)$', raw, re.M).group(1)
        approved = identity in expected or bool(re.search(r'^state: approved$', raw, re.M))
        output = root / kind / slug / 'index.html'
        if output.exists() != approved: errors.append(f'Article visibility mismatch: {identity}')
        if approved and output.exists() and 'noindex' in (pages[output].robots or ''): errors.append(f'Approved article is noindex: {identity}')
    for name in ['index.html', 'impressum.html', 'datenschutz.html']:
        if 'noindex' in (pages[root / name].robots or ''): errors.append(f'Public core page is noindex: {name}')
    for file in pages:
        if file.name == '404.html': continue
        links = [link for link in pages[file].links if 'amazon.de/shop/' in link]
        if not links: errors.append(f'{file}: Amazon affiliate link missing')
        for link in links:
            if 'tag=onamzcodingco-21' not in link: errors.append(f'{file}: affiliate tag lost')
if errors: raise SystemExit('\n'.join(errors))
print(f'{len(pages)} static HTML pages checked: links, anchors, local resources, JSON-LD, indexing rules and export boundaries OK.')
