import sys; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from lib import *
with sync_playwright() as p:
    b=p.chromium.launch(); ctx=b.new_context(viewport={"width":375,"height":812}); install_mocks(ctx,"customer")
    ctx.add_init_script("localStorage.setItem('dineflow:token','tok')")
    page=ctx.new_page(); col=Collector(page)
    page.goto(BASE+"/dashboard/user/menu",wait_until="networkidle"); page.wait_for_timeout(800)
    btns=page.get_by_role("button",name=__import__("re").compile(r"^Add"))
    print("add buttons:",btns.count())
    btns.first.click(); page.wait_for_timeout(500)
    page.evaluate("document.querySelectorAll('button')"); 
    cart=page.get_by_role("button",name=__import__("re").compile(r"cart",__import__("re").I)).first
    cart.click(); page.wait_for_timeout(700)
    text=page.inner_text("body")
    print("coupon text present:", "DINE20" in text or "oupon" in text, "| delivery text:", "Free delivery" in text or "Delivery" in text)
    import re
    print("GST/Total lines:", re.findall(r"(Subtotal[^\n]*\n[^\n]*|GST[^\n]*\n[^\n]*|Total[^\n]*\n[^\n]*)",text)[:4])
    page.screenshot(path="/tmp/cart.png")
    print("token before logout:", page.evaluate("localStorage.getItem('dineflow:token')"))
    print("console errors:",[e for e in col.errors if 'ERR_NAME' not in e][:3])
    b.close()
