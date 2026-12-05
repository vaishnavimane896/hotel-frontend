import sys; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from lib import *
def run(role, pages, redirect_checks):
    with sync_playwright() as p:
        b=p.chromium.launch()
        for vw,vh in ((375,812),):
            ctx=b.new_context(viewport={"width":vw,"height":vh})
            install_mocks(ctx, role)
            ctx.add_init_script("try{localStorage.setItem('dineflow:token','tok')}catch(e){}")
            page=ctx.new_page(); col=Collector(page)
            for path in pages:
                col.reset()
                page.goto(BASE+path, wait_until="networkidle"); page.wait_for_timeout(700)
                o=page.evaluate(OVERFLOW_JS)
                flag="OVERFLOW" if o["scrollWidth"]>o["vw"]+1 else "ok"
                errs=[e for e in col.errors+col.warnings if "ERR_NAME_NOT_RESOLVED" not in e]
                print(f"{role:8}{vw}px {path:36} {flag:9} -> {page.url.replace(BASE,'')[:40]:30} errs={len(errs)}")
                if flag!="ok": print("    ",o["scrollWidth"],o["offenders"][:3])
                for e in errs[:3]: print("    !",e[:170])
                page.screenshot(path=f"/tmp/{role}{path.replace('/','_')}.png")
            for path,expect in redirect_checks:
                page.goto(BASE+path, wait_until="networkidle"); page.wait_for_timeout(500)
                print(f"GUARD {role} {path} -> {page.url.replace(BASE,'')} (expect {expect})", "PASS" if page.url.replace(BASE,'').startswith(expect) else "FAIL")
            ctx.close()
        b.close()
U="/dashboard/user"
run("customer",[U,U+"/menu",U+"/events",U+"/orders",U+"/bookings",U+"/wishlist",U+"/notifications",U+"/payments",U+"/profile",U+"/settings",U+"/zzz"],[("/dashboard/owner",U),("/login",U)])
O="/dashboard/owner"
run("owner",[O,O+"/orders",O+"/tables",O+"/bookings",O+"/events",O+"/menu",O+"/inventory",O+"/customers",O+"/staff",O+"/profile",O+"/settings/restaurant",O+"/settings/business",O+"/settings/payments",O+"/settings/staff",O+"/settings/security",O+"/zzz"],[(U,O)])
# anonymous guard
with sync_playwright() as p:
    b=p.chromium.launch(); ctx=b.new_context(); install_mocks(ctx); page=ctx.new_page()
    for path in (O,U,O+"/orders"):
        page.goto(BASE+path, wait_until="networkidle"); page.wait_for_timeout(400)
        print("GUARD anon",path,"->",page.url.replace(BASE,""),"PASS" if "/login" in page.url else "FAIL")
    b.close()
