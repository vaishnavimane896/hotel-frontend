import { formatDate } from "@/components/pages/owner/profile/profileConfig";

export default function useProfileSummary({ p, profilePhoto, restaurant, user }) {
  const completionItems = [
    { label: "Personal Information", done: Boolean(p.firstName && p.phone) },
    { label: "Restaurant Information", done: Boolean(restaurant?.name && restaurant?.phone && restaurant?.address) },
    { label: "Add Profile Photo", done: Boolean(profilePhoto) },
    { label: "Enable Two-Factor Auth", done: Boolean(user?.twoFactorEnabled) },
  ];
  const completionPct = Math.round(
    (completionItems.filter((i) => i.done).length / completionItems.length) * 100
  );
  const accountRows = [
    { label: "Account Type", value: user?.role === "owner" ? "Restaurant Owner" : user?.role || "", highlight: true },
    ...(formatDate(user?.memberSince) ? [{ label: "Member Since", value: formatDate(user.memberSince) }] : []),
    { label: "Account Status", value: "Active", green: true },
  ];

  return { completionItems, completionPct, accountRows };
}
