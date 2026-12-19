"""Build one chapter.
python build.py 12                          -> ../Chapter 12 - <name>/ with the .html and .pdf in the chosen design
python build.py 12 notebook "path/out.html" -> the same chapter in another design from themes/, HTML only"""
import sys, re, base64, pathlib
here = pathlib.Path(__file__).parent
DESIGN = 'exam-paper'   # the chosen design: a file name from themes/, or '' for the original look
n = sys.argv[1]
theme = sys.argv[2] if len(sys.argv) > 2 else DESIGN
css = (here / 'themes' / f'{theme}.css').read_text(encoding='utf-8') if theme else '/* fonts: Literata=literata Schibsted=schibsted */'
mode = re.search(r'default: (\w+)', css)
fonts = ''
for fam, file, wt in re.findall(r'(\w+)=(\w+)(?::(\d+))?', re.search(r'fonts: (.*?)(?:\||\*/)', css)[1]):
    data = base64.b64encode((here / 'fonts' / f'{file}.woff2').read_bytes()).decode()
    fonts += f'@font-face{{font-family:{fam};font-weight:{wt or "400 800"};src:url(data:font/woff2;base64,{data}) format("woff2")}}\n'
src = (here / f'ch{n}.html').read_text(encoding='utf-8')
part = lambda k: re.search(rf'<!--{k}-->(.*?)<!--/{k}-->', src, re.S)[1].strip()
name = part('NAME')
out = (here / 'template.html').read_text(encoding='utf-8')
for k, v in {'TITLE': f'Chapter {n}: {name}', 'SHORT': f'Chapter {n}: {name}', 'THEME': css, 'MODE': mode[1] if mode else '',
             'KEY': f'-{theme}' if theme else '', 'NOTES': part('NOTES'), 'REV': part('REV'),
             'DATA': (here / f'ch{n}.js').read_text(encoding='utf-8'), 'FONTS': fonts}.items():
    out = out.replace('{{' + k + '}}', v)
f = pathlib.Path(sys.argv[3]).resolve() if len(sys.argv) > 3 else here.parent / f'Chapter {n} - {name}' / f'Chapter {n} - {name}.html'
f.parent.mkdir(exist_ok=True)
f.write_text(out, encoding='utf-8')
print(f.name, f.stat().st_size // 1024, 'KB')
if len(sys.argv) > 3: sys.exit()
# PDF of the notes and revision sheet (needs playwright and Chrome)
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    br = p.chromium.launch(channel='chrome'); pg = br.new_page(viewport={'width': 690, 'height': 980}, color_scheme='light')
    pg.goto(f.as_uri())
    pg.evaluate("document.documentElement.dataset.theme='light';document.querySelectorAll('details').forEach(d=>d.open=true);document.querySelector('#rev').hidden=false")
    pg.wait_for_timeout(400)
    pg.pdf(path=str(f.with_suffix('.pdf')), prefer_css_page_size=True, format='A4')
    br.close()
print('pdf saved')
# the progress tracker lists every chapter that exists, so refresh it too
import subprocess
subprocess.run([sys.executable, str(here / 'build_tracker.py')], check=True)
