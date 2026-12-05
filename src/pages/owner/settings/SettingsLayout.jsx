import { Outlet } from "react-router-dom";

// Each settings page renders <Hero/>, which shows the banner followed by the
// module rail, so the layout only needs to host the page.
export default function SettingsLayout() {
  return (
    <div className="w-full min-h-screen">
      <main className="w-full">
        <Outlet />
      </main>
    </div>
  );
}
