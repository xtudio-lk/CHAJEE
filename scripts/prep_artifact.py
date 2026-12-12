"""Make a Next static export (built with basePath /__CHJBASE__) work under ANY path prefix.

- HTML: /__CHJBASE__/x/ -> relative "../x/index.html"; a tiny head script records the real base at runtime.
- JS:   "/__CHJBASE__..." string literals -> (self.__CHJB+"...").
- No path segment may start with "_": _next -> nx, other _-prefixed files removed.
"""
import os, re, shutil, sys

root = os.path.abspath(sys.argv[1])
TOK = "/__CHJBASE__"
os.rename(os.path.join(root, "_next"), os.path.join(root, "nx"))

for dp, dns, fns in os.walk(root, topdown=True):
    for d in list(dns):
        if d.startswith("_"):
            shutil.rmtree(os.path.join(dp, d)); dns.remove(d)
    for f in fns:
        if f.startswith("_") or f.endswith(".txt") and f != "robots.txt":
            os.remove(os.path.join(dp, f))

BOOT = r"""(function(){var B=self.__CHJB,a=[],f=Array.prototype.push;function t(x){if(x&&typeof x[1]=="string")x[1]=x[1].split("/__CHJBASE__").join(B);return x}Object.defineProperty(a,"push",{configurable:true,get:function(){return function(){for(var i=0;i<arguments.length;i++)t(arguments[i]);return f.apply(a,arguments)}},set:function(g){f=g}});self.__next_f=a})();"""

def fix_html(s, depth):
    rel = "../" * depth or "./"
    def rep(m):
        p = m.group(1)
        if p.startswith("/_next/"):
            return rel + "nx/" + p[len("/_next/"):]
        q = re.match(r"^([^?#]*)(.*)$", p)
        path, rest = q.group(1), q.group(2)
        if path in ("", "/"):
            path = "index.html"
        else:
            path = path.lstrip("/")
            if path.endswith("/"):
                path += "index.html"
        return rel + path + rest
    pat = re.compile(r"(?<![\w.])" + re.escape(TOK) + r'''((?:/[^"'\\\s)<>,]*)?)''')
    # Flight data (self.__next_f) keeps the token; the boot script swaps in the real base at runtime.
    s = re.sub(r"(https?://[^\"'\s/]+)" + re.escape(TOK), r"\1", s)  # absolute URLs (og:image, canonical) keep the real site root
    parts = re.split(r"(<script>[^<]*?__next_f.*?</script>)", s, flags=re.S)
    s = "".join(x if i % 2 else pat.sub(rep, x) for i, x in enumerate(parts))
    s = s.replace("/_next/", "/nx/")
    boot = ('<script>self.__CHJB=new URL("%s",location.href).pathname.replace(/\\/$/,"");' % rel) + BOOT + '</script>'
    return s.replace("<head>", "<head>" + boot, 1)

def fix_js(s):
    s = re.sub(r'"' + re.escape(TOK) + r'([^"]*)"', lambda m: '(self.__CHJB+"%s")' % m.group(1).replace("/_next/", "/nx/"), s)
    return s.replace("/_next/", "/nx/").replace('"_next/', '"nx/')

left = []
for dp, dns, fns in os.walk(root):
    for f in fns:
        p = os.path.join(dp, f)
        if not f.endswith((".html", ".js", ".css", ".json", ".map")):
            continue
        s = open(p, encoding="utf-8", errors="surrogateescape").read()
        if f.endswith(".html"):
            depth = os.path.relpath(dp, root).count(os.sep) + (0 if dp == root else 1)
            n = fix_html(s, depth)
        elif f.endswith(".js"):
            n = fix_js(s)
            if f.startswith("turbopack-"):
                # The runtime matches chunk <script> tags by their raw src attribute: resolve relative ones.
                n, k = re.subn(r'([A-Za-z_$][\w$]*)\.getAttribute\("src"\)',
                               r'new URL(\1.getAttribute("src")||"",location.href).pathname', n)
                print("patched turbopack src reads:", k)
        else:
            n = s.replace("/_next/", "/nx/")
        if (TOK in n or "__CHJBASE__" in n) and not f.endswith(".html"):
            left.append(os.path.relpath(p, root))
        if n != s:
            open(p, "w", encoding="utf-8", errors="surrogateescape").write(n)
print("token left in:", left or "none")
