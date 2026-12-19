"""Build ../Progress tracker.html from tracker.html.
It takes the look from template.html and the chosen design, and lists every chapter that has a chN.js here.
build.py runs this after each chapter, so the tracker always knows which chapters exist.
python build_tracker.py"""
import re, json, base64, pathlib, subprocess
here = pathlib.Path(__file__).parent
DESIGN = re.search(r"^DESIGN = '([\w-]*)'", (here / 'build.py').read_text(encoding='utf-8'), re.M)[1]
css = (here / 'themes' / f'{DESIGN}.css').read_text(encoding='utf-8') if DESIGN else '/* fonts: Literata=literata Schibsted=schibsted */'
mode = re.search(r'default: (\w+)', css)
fonts = ''
for fam, file, wt in re.findall(r'(\w+)=(\w+)(?::(\d+))?', re.search(r'fonts: (.*?)(?:\||\*/)', css)[1]):
    data = base64.b64encode((here / 'fonts' / f'{file}.woff2').read_bytes()).decode()
    fonts += f'@font-face{{font-family:{fam};font-weight:{wt or "400 800"};src:url(data:font/woff2;base64,{data}) format("woff2")}}\n'
style = re.search(r'<style>(.*?)</style>', (here / 'template.html').read_text(encoding='utf-8'), re.S)[1]
style = style.replace('{{FONTS}}', fonts).replace('{{THEME}}', css)

# question counts and topic names of each chapter, read from its chN.js with node
nums = sorted(int(f.stem[2:]) for f in here.glob('ch*.js') if f.stem[2:].isdigit() and (here / f'{f.stem}.html').exists())
js = """const fs=require('fs'),out={};
for(const n of JSON.parse(process.argv[1])){const CH=new Function(fs.readFileSync('ch'+n+'.js','utf8')+';return CH')();
 out[n]={bank:CH.bank.length,total:CH.bank.length+CH.gens.length+CH.cases.reduce((s,c)=>s+c.qs.length,0),topics:CH.topics}}
console.log(JSON.stringify(out))"""
built = json.loads(subprocess.run(['node', '-e', js, json.dumps(nums)], cwd=here, capture_output=True, text=True, encoding='utf-8', check=True).stdout)
for n, b in built.items():
    name = re.search(r'<!--NAME-->(.*?)<!--/NAME-->', (here / f'ch{n}.html').read_text(encoding='utf-8'), re.S)[1].strip()
    b['name'] = name
    b['file'] = f'Chapter {n} - {name}/Chapter {n} - {name}.html'
    if not (here.parent / b['file']).exists(): print('warning: not built yet:', b['file'])

out = (here / 'tracker.html').read_text(encoding='utf-8')
for k, v in {'STYLE': style, 'MODE': mode[1] if mode else '', 'KEY': f'-{DESIGN}' if DESIGN else '', 'BUILT': json.dumps(built, ensure_ascii=False)}.items():
    out = out.replace('{{' + k + '}}', v)
f = here.parent / 'Progress tracker.html'
f.write_text(out, encoding='utf-8')
print(f.name, f.stat().st_size // 1024, 'KB, chapters with notes:', ', '.join(map(str, nums)))
