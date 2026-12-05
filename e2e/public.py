import sys; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from lib import *
PAGES=["/","/menu","/events","/services","/about","/contact","/login","/signup","/register","/forgot-password","/nope"]
with sync_playwright() as p:
    b=p.chromium.launch()
    for vw,vh in ((375,812),(768,1024)):
        ctx=b.new_context(viewport={"width":vw,"height":vh}, device_scale_factor=1)
        install_mocks(ctx)
        page=ctx.new_page(); col=Collector(page)
        for path in PAGES:
            col.reset()
            page.goto(BASE+path, wait_until="networkidle"); page.wait_for_timeout(600)
            o=page.evaluate(OVERFLOW_JS)
            flag = "OVERFLOW" if o["scrollWidth"]>o["vw"]+1 else "ok"
            print(f"{vw}px {path:18} {flag:9} title={page.title()[:40]!r} errs={len(col.errors)} warns={len(col.warnings)}")
            if flag!="ok": print("   ",o)
            for e in (col.errors+col.warnings)[:3]: print("    !",e[:160])
            if vw==375: page.screenshot(path=f"/tmp/pub{path.replace('/','_') or '_home'}.png", full_page=False)
        ctx.close()
    b.close()
