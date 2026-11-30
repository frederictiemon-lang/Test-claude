import sys, re
from lxml import html
for path in sys.argv[1:]:
    t = html.parse(path).getroot()
    for bad in t.xpath('//script|//style|//noscript|//svg'):
        bad.drop_tree()
    main = t.xpath('//main') or t.xpath('//body')
    txt = main[0].text_content()
    txt = re.sub(r'[ \t\r\f\v]+', ' ', txt)
    txt = re.sub(r'\n\s*\n+', '\n', txt)
    print('=====', path, '=====')
    print(txt.strip())
