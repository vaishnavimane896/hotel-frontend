import { Crop, ImageUp, Trash2, UserRound } from "lucide-react";
import { motion } from "motion/react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import SectionCard from "@/components/pages/user/shared/SectionCard";
import { AvatarMenu, useAvatarEditor } from "@/components/pages/user/shared/avatarEditor";
import { useAccountStore } from "@/context/user/userAccountStore";

const initials = (name) => name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();

export default function ProfilePictureCard() {
  const profile = useAccountStore((s) => s.profile);
  const editor = useAvatarEditor();

  return (
    <SectionCard icon={ImageUp} title="Profile Picture" description="Update your profile picture.">
      <div className="flex items-center gap-5">
        <div className="relative shrink-0">
          <motion.div key={profile.avatar} initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 300, damping: 22 }}>
            <Avatar className="size-[104px] ring-4 ring-primary-100">
              {profile.avatar ? <AvatarImage src={profile.avatar} alt={profile.fullName} /> : null}
              <AvatarFallback className="bg-primary-100 text-2xl font-extrabold text-primary">{initials(profile.fullName) || <UserRound />}</AvatarFallback>
            </Avatar>
          </motion.div>
          <AvatarMenu editor={editor} className="absolute bottom-0 right-0 grid size-8 place-items-center rounded-full border-2 border-white bg-slate-900 text-white shadow hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
        </div>
        <div className="min-w-0 space-y-2">
          <Button onClick={editor.pick} className="h-10 w-full rounded-xl px-4 text-[13px] font-bold sm:w-auto"><ImageUp className="size-4" />Change Photo</Button>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" disabled={!editor.hasAvatar} onClick={editor.edit} className="h-10 rounded-xl border-border px-3.5 text-[13px] font-semibold"><Crop className="size-4" />Edit</Button>
            <Button variant="outline" disabled={!editor.hasAvatar} onClick={editor.remove} className="h-10 rounded-xl border-border px-3.5 text-[13px] font-semibold text-rose-600 hover:bg-rose-50 hover:text-rose-600"><Trash2 className="size-4" />Remove</Button>
          </div>
          <p className="text-xs text-muted-foreground">JPG, PNG (Max 5MB)</p>
        </div>
      </div>
      {editor.error ? <p role="alert" className="mt-3 text-xs font-medium text-rose-600">{editor.error}</p> : null}
      {editor.elements}
    </SectionCard>
  );
}
