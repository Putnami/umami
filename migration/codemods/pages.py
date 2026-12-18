#!/usr/bin/env python3
"""Rewrites the Next.js App Router pages under src/app as Putnami pages, in place.

For each page.tsx (parallel-route slots excluded):
  - the document title is computed from its `metadata` and the nearest layout's title
    template, the way Next.js resolves it, and rendered with <Title>;
  - the `metadata`, `dynamic` and `Metadata` declarations are removed;
  - `params` (a promise in Next.js) comes from useParams();
  - the default export becomes `page().render(...)`.
Pages whose body still awaits something (server-side queries) are listed for manual work.

Usage: python3 migration/codemods/pages.py [--dry-run]
"""
import os
import re
import sys

ROOT = os.path.join(os.path.dirname(__file__), '..', '..')
APP = os.path.join(ROOT, 'src', 'app')
DRY = '--dry-run' in sys.argv


def read(path):
    with open(path) as f:
        return f.read()


def metadata_title(source):
    """Returns (title, template, default) from a `metadata` export."""
    m = re.search(r'export const metadata(?:: Metadata)? = \{(.*?)\n\};', source, re.S)
    if not m:
        return None, None, None
    body = m.group(1)
    simple = re.search(r"title:\s*'([^']*)'", body)
    if simple:
        return simple.group(1), None, None
    template = re.search(r"template:\s*'([^']*)'", body)
    default = re.search(r"default:\s*'([^']*)'", body)
    return None, template and template.group(1), default and default.group(1)


def layouts_above(page_dir):
    """Layout files from the page's directory up to src/app, nearest first."""
    out = []
    d = page_dir
    while True:
        layout = os.path.join(d, 'layout.tsx')
        if os.path.exists(layout):
            out.append(layout)
        if os.path.samefile(d, APP):
            break
        d = os.path.dirname(d)
    return out


def resolve_title(page_path, source):
    title, template, default = metadata_title(source)
    if title is None and default:
        return default
    for layout in layouts_above(os.path.dirname(page_path)):
        _, l_template, l_default = metadata_title(read(layout))
        if title is not None and l_template:
            return l_template.replace('%s', title)
        if title is None and l_default:
            return l_default
    return title


def transform(path):
    source = read(path)
    title = resolve_title(path, source)
    out = source
    out = re.sub(r"import type \{ Metadata \} from 'next';\n", '', out)
    out = re.sub(r'\nexport const metadata(?:: Metadata)? = \{.*?\n\};\n', '\n', out, flags=re.S)
    out = re.sub(r"\nexport const dynamic = '[^']*';\n", '\n', out)

    # The default export: drop async and the props, keep the body.
    m = re.search(r'export default (async )?function(\s+\w+)?\s*\(', out)
    if not m:
        return None, 'no default function export'
    start = m.start()
    # Find the matching closing paren of the parameter list.
    i = m.end()
    depth = 1
    while depth:
        c = out[i]
        if c in '({':
            depth += 1
        elif c in ')}':
            depth -= 1
        i += 1
    params = out[m.end():i - 1]
    uses_params = 'params' in params
    name = (m.group(2) or '').strip() or 'Page'
    if name == 'Page':
        name = 'PageContent'
    out = out[:start] + f'function {name}() ' + out[i:].lstrip().replace(')', '', 0)
    out = re.sub(r'function ' + name + r'\(\) :[^{]*\{', f'function {name}() {{', out)
    if uses_params:
        out = out.replace('await params', 'useParams()')
    body_after = out[out.index(f'function {name}()'):]
    manual = 'await ' in body_after.split('\nexport default')[0]

    imports = ['page', 'Title'] + (['useParams'] if uses_params else [])
    import_line = f"import {{ {', '.join(imports)} }} from '@putnami/web';\n"
    lines = out.split('\n')
    # Insert after a leading 'use client' directive, if any.
    insert_at = 1 if lines and lines[0].startswith("'use client'") else 0
    lines.insert(insert_at, import_line.rstrip('\n'))
    out = '\n'.join(lines).rstrip('\n') + '\n'
    title_expr = f'<Title>{title}</Title>' if title else ''
    out += (
        f'\nexport default page().render(function {name}Page() {{\n'
        f'  return (\n    <>\n      {title_expr}\n      <{name} />\n    </>\n  );\n}});\n'
    )
    return out, ('manual: awaits in body' if manual else None)


def main():
    pages = []
    for d, _, files in os.walk(APP):
        if '/@' in d:
            continue
        if 'page.tsx' in files:
            pages.append(os.path.join(d, 'page.tsx'))
    for path in sorted(pages):
        out, note = transform(path)
        rel = os.path.relpath(path, ROOT)
        if out is None:
            print(f'SKIP {rel}: {note}')
            continue
        if note:
            print(f'NOTE {rel}: {note}')
        if not DRY:
            with open(path, 'w') as f:
                f.write(out)
    print(f'{len(pages)} pages')


main()
