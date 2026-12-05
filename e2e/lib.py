import json, re
from playwright.sync_api import sync_playwright

BASE = "http://localhost:4173"
now_ms = 1_764_545_000_000  # ~Dec 1 2026

RESTAURANT = {"id": "r1", "name": "DineFlow Bistro", "phone": "+91 20 1234 5678", "email": "hello@dineflow.test", "address": "12 MG Road", "city": "Pune", "state": "Maharashtra", "pincode": "411001", "country": "India", "openingTime": "11:00", "closingTime": "23:00", "description": "Modern bistro", "logo": "", "heroImage": "", "social": {}}
MENU = [
    {"id": f"M-{i}", "name": n, "description": f"{n} made fresh", "price": p, "salePrice": None, "categoryId": c.lower(), "categoryName": c, "category": c, "image": "", "labels": l, "allergens": [], "prepTime": "15", "calories": "300", "isAvailable": True, "isPopular": i % 2 == 0, "addedAt": i}
    for i, (n, p, c, l) in enumerate([("Paneer Tikka", 240, "Starters", ["Vegetarian"]), ("Chicken Wings", 280, "Starters", []), ("Margherita Pizza", 320, "Mains", ["Vegetarian"]), ("Butter Chicken", 360, "Mains", ["Spicy"]), ("Gulab Jamun", 120, "Desserts", ["Vegetarian"]), ("Cold Coffee", 140, "Drinks", [])])
]
EVENTS = [{"id": "EVT-1", "title": "Acoustic Night", "cat": "Live Music", "tag": "Popular", "date": "2026-12-20", "time": "7:00 PM – 10:00 PM", "desc": "Live acoustic set", "features": [], "price": 499, "capacity": 80, "image": "", "published": True}]
ORDERS = [
    {"id": "ORD-1002", "code": "ORD-1002", "type": "Takeaway", "status": "Preparing", "placedAt": now_ms - 600_000, "items": [{"menuItemId": "M-0", "name": "Paneer Tikka", "qty": 2, "price": 240, "notes": []}, {"menuItemId": "M-4", "name": "Gulab Jamun", "qty": 1, "price": 120, "notes": []}], "history": [{"status": "New", "at": now_ms - 600_000}, {"status": "Confirmed", "at": now_ms - 500_000}, {"status": "Preparing", "at": now_ms - 400_000}]},
    {"id": "ORD-1001", "code": "ORD-1001", "type": "Dine In", "status": "Completed", "placedAt": now_ms - 86_400_000 * 2, "items": [{"menuItemId": "M-3", "name": "Butter Chicken", "qty": 1, "price": 360, "notes": []}], "history": [{"status": "New", "at": now_ms - 86_400_000 * 2}, {"status": "Completed", "at": now_ms - 86_000_000 * 2}]},
]
BOOKINGS = [{"id": "BKG-1001", "code": "BKG-1001", "kind": "event", "status": "Confirmed", "name": "Test", "phone": "9876543210", "guests": 2, "date": "2026-12-20", "time": "7:00 PM", "eventId": "EVT-1", "eventTitle": "Acoustic Night", "total": 998, "createdAt": now_ms - 100_000}]

def user(role):
    return {"id": "u1", "role": role, "firstName": "Test", "lastName": "User", "email": "test@example.com", "phone": "9876543210", "isActive": True, "emailVerified": True, **({"staffRole": "Manager"} if role == "staff" else {})}

def install_mocks(ctx, role=None):
    def ok(route, data, status=200):
        route.fulfill(status=status, content_type="application/json", body=json.dumps({"success": status < 400, "data": data} if status < 400 else {"success": False, "message": "Unauthorized"}))
    def handler(route):
        req = route.request
        path = re.sub(r".*?/api", "", req.url.split("?")[0])
        m = req.method
        if path == "/public/restaurant": return ok(route, RESTAURANT)
        if path == "/public/menu": return ok(route, MENU)
        if path == "/public/events": return ok(route, EVENTS)
        if path == "/public/tables" or path == "/public/menu/categories": return ok(route, [])
        if path in ("/auth/me",) and role: return ok(route, {"user": user(role), "restaurant": RESTAURANT})
        if path == "/auth/refresh":
            return ok(route, {"user": user(role), "restaurant": RESTAURANT, "accessToken": "tok"}) if role else ok(route, None, 401)
        if path == "/auth/me": return ok(route, None, 401)
        if path == "/my/orders": return ok(route, ORDERS)
        if path == "/my/bookings": return ok(route, BOOKINGS)
        if path == "/orders" and m == "GET": return ok(route, [])
        if path in ("/tables/floor",): return ok(route, {"sections": [], "tables": [], "decor": []})
        if path in ("/tables/settings",): return ok(route, {})
        if m == "GET": return ok(route, [])
        return ok(route, {})
    ctx.route(re.compile(r".*/api/.*"), handler)

class Collector:
    def __init__(self, page):
        self.errors, self.warnings = [], []
        page.on("console", lambda msg: (self.errors if msg.type == "error" else self.warnings if msg.type == "warning" else []).append(msg.text[:200]))
        page.on("pageerror", lambda e: self.errors.append("PAGEERROR " + str(e)[:200]))
    def reset(self): self.errors.clear(); self.warnings.clear()

OVERFLOW_JS = """() => {
  const vw = document.documentElement.clientWidth;
  const out = [];
  for (const el of document.querySelectorAll('body *')) {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    const cs = getComputedStyle(el);
    if (cs.position === 'fixed') continue;
    if (r.right > vw + 1 && !el.closest('[class*="overflow-x"], [class*="overflow-auto"], [class*="overflow-hidden"], table, [role="dialog"], [aria-hidden="true"]')) {
      out.push((el.tagName + '.' + (el.className && el.className.toString ? el.className.toString().slice(0, 50) : '')).slice(0, 90) + ' right=' + Math.round(r.right));
      if (out.length >= 5) break;
    }
  }
  return { vw, scrollWidth: document.documentElement.scrollWidth, offenders: out };
}"""
