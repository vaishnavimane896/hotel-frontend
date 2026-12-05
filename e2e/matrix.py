import sys; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from lib import *
U="/dashboard/user"; O="/dashboard/owner"
SETS=[(None,["/","/menu","/events","/services","/about","/contact","/login","/signup","/register","/forgot-password","/nope"]),
("customer",[U,U+"/menu",U+"/events",U+"/orders",U+"/bookings",U+"/wishlist",U+"/notifications",U+"/payments",U+"/profile",U+"/settings"]),
("owner",[O,O+"/orders",O+"/tables",O+"/bookings",O+"/events",O+"/menu",O+"/inventory",O+"/customers",O+"/staff",O+"/profile"]+[O+"/settings/"+s for s in ("restaurant","business","digital-menu","system","orders","menu","tables","payments","notifications","staff","security")])]
bad=0
with sync_playwright() as p:
    b=p.chromium.launch()
    for vw,vh in [(int(sys.argv[1]),int(sys.argv[2]))]:
        for role,pages in SETS:
            ctx=b.new_context(viewport={"width":vw,"height":vh}); install_mocks(ctx,role)
            ctx.add_init_script("try{localStorage.setItem('dineflow:token','tok')}catch(e){}") if role else None
            page=ctx.new_page(); col=Collector(page)
            for path in pages:
                col.reset(); page.goto(BASE+path,wait_until="networkidle"); page.wait_for_timeout(450)
                o=page.evaluate(OVERFLOW_JS); errs=[e for e in col.errors if "ERR_NAME_NOT_RESOLVED" not in e and "401" not in e]
                if o["scrollWidth"]>o["vw"]+1 or errs:
                    bad+=1; print(f"{vw}px {role or 'anon':8}{path:38} scrollW={o['scrollWidth']} {o['offenders'][:2]} {errs[:2]}")
            ctx.close()
    b.close()
print("problems:",bad)
