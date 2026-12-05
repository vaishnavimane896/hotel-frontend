// Data for the Staff module (restaurant team). Mirrors the DineFlow staff design.

export const ROLE_OPTIONS = [
  "Chef",
  "Manager",
  "Waiter",
  "Cashier",
  "Bartender",
  "Cleaner",
  "Delivery",
  "Admin",
];

export const DEPARTMENTS = [
  "Kitchen",
  "Management",
  "Service",
  "Front Desk",
  "Bar",
  "Housekeeping",
  "Logistics",
];

export const roleDepartment = {
  Chef: "Kitchen",
  Manager: "Management",
  Waiter: "Service",
  Cashier: "Front Desk",
  Bartender: "Bar",
  Cleaner: "Housekeeping",
  Delivery: "Logistics",
  Admin: "Management",
};

export const SHIFTS = ["Morning (6 AM – 2 PM)", "Evening (2 PM – 10 PM)", "Night (10 PM – 6 AM)", "Split shift"];

export const initialStaffMembers = [];
export const initialAnnouncements = [];

/* ---------- Roles ---------- */
export const initialRoleCards = [
  { id: "chef", name: "Chef", color: "blue", desc: "Kitchen access and menu management for the kitchen team." },
  { id: "manager", name: "Manager", color: "purple", desc: "Management access to operations and reports." },
  { id: "waiter", name: "Waiter", color: "indigo", desc: "Table service, order taking, and table status updates." },
  { id: "cashier", name: "Cashier", color: "orange", desc: "Billing and payment management at the front desk." },
  { id: "bartender", name: "Bartender", color: "amber", desc: "Bar orders, beverage stock, and drink menu access." },
  { id: "cleaner", name: "Cleaner", color: "rose", desc: "Table cleaning status and housekeeping tasks." },
  { id: "delivery", name: "Delivery", color: "green", desc: "Delivery order pickup, routes, and status updates." },
  { id: "admin", name: "Admin", color: "sky", desc: "Administration access for the restaurant team." },
];

/* ---------- Permissions ---------- */
export const PERMISSION_MODULES = [
  "Dashboard", "Orders", "Tables", "Menu", "Inventory", "Customers", "Staff", "Reports", "Settings",
];
export const PERMISSION_ACTIONS = ["view", "create", "edit", "delete", "export"];

const grid = (rows) =>
  PERMISSION_MODULES.reduce((acc, mod, i) => {
    acc[mod] = PERMISSION_ACTIONS.reduce((a, act, j) => ({ ...a, [act]: Boolean(rows[i][j]) }), {});
    return acc;
  }, {});

export const initialPermissionMatrix = {
  Admin: grid(PERMISSION_MODULES.map(() => [1, 1, 1, 1, 1])),
  Manager: grid([
    [1, 1, 1, 1, 1],
    [1, 1, 1, 0, 0],
    [1, 1, 1, 0, 0],
    [1, 0, 1, 1, 1],
    [1, 1, 0, 0, 0],
    [1, 0, 1, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 1, 1, 0, 0],
  ]),
  Chef: grid([
    [1, 0, 0, 0, 0],
    [1, 0, 1, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 1, 1, 0, 0],
    [1, 1, 1, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
  ]),
  Waiter: grid([
    [1, 0, 0, 0, 0],
    [1, 1, 1, 0, 0],
    [1, 0, 1, 0, 0],
    [1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
  ]),
  Cashier: grid([
    [1, 0, 0, 0, 0],
    [1, 1, 1, 0, 1],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [1, 1, 1, 0, 0],
    [0, 0, 0, 0, 0],
    [1, 0, 0, 0, 1],
    [0, 0, 0, 0, 0],
  ]),
  Bartender: grid([
    [1, 0, 0, 0, 0],
    [1, 1, 1, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 0, 1, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
  ]),
  Cleaner: grid([
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [1, 0, 1, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
  ]),
  Delivery: grid([
    [1, 0, 0, 0, 0],
    [1, 0, 1, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
  ]),
};

/* ---------- Activity logs ---------- */
export const ACTIVITY_TYPES = {
  login: { label: "Logged In", tone: "emerald" },
  logout: { label: "Logged Out", tone: "rose" },
  menu: { label: "Updated Menu", tone: "orange" },
  order: { label: "Created Order", tone: "blue" },
  profile: { label: "Updated Profile", tone: "purple" },
  delete: { label: "Deleted Item", tone: "rose" },
  staff: { label: "Added Staff", tone: "orange" },
};

export const initialActivityLogs = [];

/* ---------- Settings ---------- */
export const initialStaffSettings = {
  idFormat: "STF-{number}",
  defaultDept: "Kitchen",
  workStart: "09:00",
  workEnd: "18:00",
  weekOff: "Sunday",
  selfUpdate: true,
  requireApproval: false,
  graceMinutes: "10",
  lateAfter: "15",
  overtime: true,
  notifyLate: true,
  notifyLeave: true,
  notifyNewStaff: false,
  defaultRole: "Waiter",
  pinLength: "4",
  sessionTimeout: "30",
  twoFactorManagers: false,
};
