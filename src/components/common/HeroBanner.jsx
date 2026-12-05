import { motion } from "motion/react";

/**
 * HeroBanner — compact DineFlow banner.
 *
 * Layout (desktop):  [ text / custom left ] [ food photo (faded) ] [ stacked actions ]
 *
 * - Fixed, compact height (no more giant empty banners).
 * - The photo is absolutely positioned and faded on both edges so it blends
 *   into the peach gradient; it never decides the banner height.
 * - Actions live in their own column on the right, so they can never
 *   overlap the photo or the decorative tagline.
 */
export default function HeroBanner({
  eyebrow,
  title,
  subtitle,
  image,
  imageAlt = "",
  imagePosition = "center",
  left, // optional custom left content (replaces eyebrow/title/subtitle)
  actions, // stacked buttons on the right
  leftClassName = "md:w-[42%] lg:w-[38%]",
  className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      className={`relative overflow-hidden rounded-3xl border border-primary-200/50 shadow-sm ${className}`}
      style={{
        background:
          "linear-gradient(135deg, #f8fafc 0%, #eef2ff 45%, #dbe4ff 100%)" }}
    >
      {/* top accent bar */}
      <div
        className="absolute inset-x-0 top-0 h-1 z-20"
        style={{ background: "linear-gradient(to right, #2d5bff, #f59e0b, #6090ff)" }}
      />

      <div className="relative flex flex-col md:flex-row md:items-stretch md:min-h-[168px]">
        {/* Left content */}
        <div className={`relative z-10 flex flex-col justify-center gap-1 p-5 pt-6 sm:p-6 sm:pt-7 shrink-0 ${leftClassName}`}>
          {left ? (
            left
          ) : (
            <>
              {eyebrow && (
                <p className="text-[11px] font-extrabold uppercase tracking-[0.15em] text-primary">
                  {eyebrow}
                </p>
              )}
              <h1 className="text-2xl sm:text-[28px] font-extrabold text-foreground leading-tight tracking-tight">
                {title}
              </h1>
              {subtitle && (
                <p className="text-sm text-muted-foreground mt-1 max-w-md leading-relaxed">
                  {subtitle}
                </p>
              )}
            </>
          )}
        </div>

        {/* Middle — food photo, absolutely positioned so it never stretches the banner */}
        {image && (
          <div className="relative hidden md:block flex-1 min-w-0">
            <img
              src={image}
              alt={imageAlt}
              aria-hidden={imageAlt ? undefined : true}
              onError={(e) => { e.currentTarget.style.display = "none"; }}
              className="absolute inset-0 h-full w-full object-cover"
              style={{
                objectPosition: imagePosition,
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0%, #000 28%, #000 88%, transparent 100%)",
                maskImage:
                  "linear-gradient(to right, transparent 0%, #000 28%, #000 88%, transparent 100%)" }}
            />
          </div>
        )}
        {!image && <div className="hidden md:block flex-1" />}

        {/* Right — stacked actions */}
        {actions && (
          <div className="relative z-10 flex flex-row flex-wrap md:flex-col md:justify-center gap-2 p-5 pt-0 sm:p-6 sm:pt-0 md:pt-6 md:pl-2 md:w-[200px] lg:w-[210px] shrink-0">
            {actions}
          </div>
        )}
      </div>
    </motion.div>
  );
}

/* Shared button styles so every banner looks identical */
export const heroPrimaryBtn =
  "h-10 w-full justify-center gap-2 rounded-xl px-4 text-sm font-bold text-white shadow-md hover:brightness-105 border-0";
export const heroPrimaryStyle = {
  background: "linear-gradient(180deg, #6090ff, #2d5bff)",
  boxShadow: "0 8px 18px -8px rgba(45,91,255,0.7)" };
export const heroSecondaryBtn =
  "h-9 w-full justify-center gap-2 rounded-xl border border-border bg-card px-4 text-xs font-semibold text-foreground shadow-sm hover:bg-slate-50";
