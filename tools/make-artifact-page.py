#!/usr/bin/env python3
"""Write the hub as one page for publishing as a playable link: index.html's body with hub.css inlined.
Usage: tools/make-artifact-page.py OUT.html   (publish it with map/data/*.js, map/settings.js, dist/hub.js, and for the advisers
dist/advisors.js, dist/advisors-3d.js and hub/advisors/models/*.js, as files at those same paths)"""
import sys, os
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
s = open(os.path.join(root, "index.html")).read()
css = open(os.path.join(root, "hub", "hub.css")).read()
body = s[s.index("<body>") + 6 : s.index("</body>")]
head = ('<title>OzBot</title>\n<link rel="preconnect" href="https://fonts.googleapis.com">\n'
        '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&family=Alegreya+Sans:wght@400;500;700&display=swap">\n')
open(sys.argv[1], "w").write(head + "<style>\n:root { color-scheme: dark; }\n" + css + "\n</style>\n" + body)
