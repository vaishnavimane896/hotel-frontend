import { useState } from "react";
import { motion } from "motion/react";
import {
  Camera,
  Check,
  Crown,
  Mail,
  MapPin,
  Pencil,
  Phone,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import HeroBanner, { heroPrimaryBtn, heroPrimaryStyle } from "@/components/common/HeroBanner";
import PhotoEditorDialog from "@/components/common/PhotoEditorDialog";
import { useImagePicker } from "@/components/common/useImagePicker";
import useAuthStore from "@/stores/authStore";
import { useUpdateProfile } from "@/api/authApi";
import { useRestaurantProfile, useUpdateRestaurant } from "@/api/restaurantApi";
import { getErrorMessage } from "@/lib/api";
import {
  businessFromRestaurant,
  personalFromUser,
  validateBusiness,
  validatePersonal,
} from "@/components/pages/owner/profile/profileConfig";
import useEditableSection from "@/components/pages/owner/profile/hooks/useEditableSection";
import EditProfileDialog from "@/components/pages/owner/profile/EditProfileDialog";
import useProfileSummary from "@/components/pages/owner/profile/hooks/useProfileSummary";
import useProfileSave from "@/components/pages/owner/profile/hooks/useProfileSave";
import useProfilePhoto from "@/components/pages/owner/profile/hooks/useProfilePhoto";
import ProfileTabNav from "@/components/pages/owner/profile/ProfileTabNav";
import ProfilePersonalTab from "@/components/pages/owner/profile/ProfilePersonalTab";
import ProfileAccountTab from "@/components/pages/owner/profile/ProfileAccountTab";
import ProfileSecurityTab from "@/components/pages/owner/profile/ProfileSecurityTab";
import ProfileSidebar from "@/components/pages/owner/profile/ProfileSidebar";

export default function ProfileModule() {
  const [activeTab, setActiveTab] = useState("personal");
  const user = useAuthStore((st) => st.user);
  const updateProfile = useUpdateProfile();
  const restaurantQuery = useRestaurantProfile();
  const updateRestaurant = useUpdateRestaurant();
  const restaurant = restaurantQuery.data;
  const profilePhoto = user?.avatar || "";
  const restaurantLogo = restaurant?.logo || "";
  const logoPicker = useImagePicker({
    onApply: (dataUrl) => {
      updateRestaurant.mutate({ logo: dataUrl }, {
        onSuccess: () => showSuccess("Restaurant logo updated."),
        onError: (error) => setFormError(getErrorMessage(error)),
      });
    },
    title: "Edit Restaurant Logo",
    description: "Drag to reposition, scroll or use the sliders to zoom, rotate and adjust.",
    applyLabel: "Apply Logo",
    keepTransparency: true,
  });
  const [successMessage, setSuccessMessage] = useState("");
  const [formError, setFormError] = useState("");
  const [editProfileOpen, setEditProfileOpen] = useState(false);
  // File picked by the user, waiting to be edited in PhotoEditorDialog
  const [pendingPhoto, setPendingPhoto] = useState(null);

  const personal = useEditableSection(personalFromUser(user), validatePersonal, user);
  const business = useEditableSection(businessFromRestaurant(restaurant), validateBusiness, restaurant);
  const p = personal.saved;
  const fullName = `${p.firstName} ${p.lastName}`.trim() || user?.displayName || "Owner";
  const initials = fullName.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();

  const { completionItems, completionPct, accountRows } = useProfileSummary({ p, profilePhoto, restaurant, user });

  const showSuccess = (msg) => {
    setSuccessMessage(msg);
    setTimeout(() => setSuccessMessage(""), 4000);
  };

  const {
    savePersonal,
    saveBusiness,
    openEditProfile,
    handleEditProfileSave,
  } = useProfileSave({
    business,
    personal,
    setEditProfileOpen,
    setFormError,
    showSuccess,
    updateProfile,
    updateRestaurant,
  });

  // Step 1: user picks a file -> open the editor instead of applying directly
  const { handlePhotoUpload, handlePhotoApply } = useProfilePhoto({ setFormError, setPendingPhoto, showSuccess, updateProfile });

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="sec-scope p-4 sm:p-5 space-y-5 max-w-[1500px] mx-auto"
    >
      {/* Success Toast */}
      {successMessage && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl flex items-center gap-2 text-sm font-medium animate-in fade-in shadow-sm">
          <Check className="h-4 w-4 text-emerald-600 shrink-0" /> {successMessage}
        </div>
      )}

      {formError && (
        <div role="alert" className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-sm font-medium">{formError}</div>
      )}

      {/* ── Profile Hero Banner ── */}
      <HeroBanner
        leftClassName="md:w-auto lg:w-[46%]"
        image="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=80"
        imagePosition="center"
        left={
          <div className="flex items-center gap-4">
            <div className="relative shrink-0">
              {profilePhoto ? (
                <img
                  src={profilePhoto}
                  alt="Profile"
                  className="h-20 w-20 rounded-full object-cover border-4 border-white shadow-lg"
                />
              ) : (
                <div className="h-20 w-20 rounded-full border-4 border-white bg-primary-100 text-primary flex items-center justify-center text-xl font-extrabold shadow-lg">
                  {initials || <User className="h-8 w-8" />}
                </div>
              )}
              <Label className="absolute bottom-0 right-0 h-7 w-7 rounded-full bg-primary text-white flex items-center justify-center cursor-pointer shadow-md hover:bg-primary-600 transition-colors">
                <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="sr-only">Change profile photo</span>
                <input type="file" accept="image/*" onChange={handlePhotoUpload} className="sr-only" />
              </Label>
            </div>
            <div className="min-w-0">
              <h1 className="text-xl font-extrabold text-foreground truncate">{fullName}</h1>
              <div className="flex flex-wrap items-center gap-1.5 mt-1">
                <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-amber-100 text-amber-700 border border-amber-200 px-2 py-0.5 rounded-full">
                  <Crown className="h-3 w-3" /> Restaurant Owner
                </span>
                <span className="text-[10px] font-bold bg-emerald-100 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full">
                  ● Active Account
                </span>
              </div>
              <div className="mt-2 space-y-0.5 text-xs text-muted-foreground">
                <p className="flex items-center gap-1.5 truncate"><Mail className="h-3.5 w-3.5 shrink-0" /> {p.email}</p>
                {p.phone && <p className="flex items-center gap-1.5"><Phone className="h-3.5 w-3.5 shrink-0" /> {p.phone}</p>}
                {p.location && <p className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 shrink-0" /> {p.location}</p>}
              </div>
            </div>
          </div>
        }
        actions={
          <Button type="button" onClick={openEditProfile} className={heroPrimaryBtn} style={heroPrimaryStyle}>
            <Pencil className="h-4 w-4" /> Edit Profile
          </Button>
        }
      />

      {/* ── Tabs + Content Layout ── */}
      <div className="flex flex-col lg:flex-row gap-5 items-stretch lg:items-start">
        {/* Left: Tabs + Form */}
        <div className="flex-1 min-w-0 space-y-5">
          {/* Tab nav */}
          <ProfileTabNav activeTab={activeTab} setActiveTab={setActiveTab} />

          {/* Personal Info */}
          {activeTab === "personal" && (
            <ProfilePersonalTab
              business={business}
              logoPicker={logoPicker}
              personal={personal}
              restaurantLogo={restaurantLogo}
              saveBusiness={saveBusiness}
              savePersonal={savePersonal}
              setFormError={setFormError}
              updateRestaurant={updateRestaurant}
           />
          )}

          {activeTab === "account" && (
            <ProfileAccountTab accountRows={accountRows} />
          )}

          {activeTab === "security" && (
            <ProfileSecurityTab />
          )}

        </div>

        {/* Right: Sidebar (Profile Completion + Account Status + Quick Actions) */}
        <ProfileSidebar accountRows={accountRows} completionItems={completionItems} completionPct={completionPct} />
      </div>

      <EditProfileDialog
        key={editProfileOpen ? "open" : "closed"}
        open={editProfileOpen}
        onClose={() => setEditProfileOpen(false)}
        values={personal.saved}
        onSave={handleEditProfileSave}
      />

      {logoPicker.dialog}

      {/* Photo editor: crop, zoom, rotate, flip, filters */}
      <PhotoEditorDialog
        open={!!pendingPhoto}
        file={pendingPhoto}
        onClose={() => setPendingPhoto(null)}
        onApply={handlePhotoApply}
      />
    </motion.div>
  );
}