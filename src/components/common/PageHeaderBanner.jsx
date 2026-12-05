import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronDown } from "lucide-react";

/**
 * PageHeaderBanner — redesigned to match DineFlow design.
 * Large hero-style banner with food imagery, gradient overlay,
 * decorative italic text, and action buttons.
 */
export default function PageHeaderBanner({
  icon: Icon,
  title,
  badgeText,
  badgeIcon: BadgeIcon,
  subtitle,
  actionLabel = "Save",
  actionIcon: ActionIcon,
  onAction,
  showGradientBar = false,
  badgeVariant = "solid",
  accentColor = "#2d5bff",
  variant = "default",
  iconFilled = false,
  decorIcon,
  children,
  // Hero banner props
  heroImage,           // URL of food image for right side
  heroTag,             // decorative italic text e.g. "Good Food"
  heroTagSub,          // second line of decorative text e.g. "Good Business!"
  pageLabel,           // small label above title e.g. "MENU MANAGEMENT"
}) {
  const showcase = variant === "showcase";
  const DecorIcon = decorIcon || Icon;

  // Hero variant — matches the design images exactly
  const isHero = !!heroImage || !!heroTag || !!pageLabel;

  if (isHero) {
    return (
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl shadow-sm"
        style={{ background: "linear-gradient(135deg, #f8fafc 0%, #fff3e8 40%, #fde8d0 100%)" }}
      >
        {/* Top accent bar */}
        <div
          className="h-1 w-full"
          style={{ background: `linear-gradient(to right, ${accentColor}, #f59e0b, #6090ff)` }}
        />

        <div className="relative flex flex-col md:flex-row items-stretch min-h-[160px] md:min-h-[180px]">
          {/* Left content */}
          <div className="flex-1 p-6 sm:p-7 flex flex-col justify-between z-10">
            {/* Page label */}
            {pageLabel && (
              <p className="text-xs font-extrabold uppercase tracking-[0.15em] mb-2" style={{ color: accentColor }}>
                {pageLabel}
              </p>
            )}

            {/* Title */}
            <div className="flex-1">
              <h1 className="text-2xl sm:text-[28px] font-extrabold text-foreground leading-tight tracking-tight">
                {title}
                {Icon && (
                  <span className="inline-flex items-center justify-center w-7 h-7 ml-2 rounded-lg align-middle" style={{ backgroundColor: `${accentColor}1A`, color: accentColor }}>
                    <Icon className="w-4 h-4" />
                  </span>
                )}
              </h1>
              {subtitle && (
                <p className="text-sm text-muted-foreground mt-2 max-w-md leading-relaxed">{subtitle}</p>
              )}
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center gap-2 mt-5">
              {children}
              {onAction && (
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    type="button"
                    onClick={onAction}
                    className="gap-2 font-bold h-10 px-5 rounded-xl text-white text-sm shadow-lg"
                    style={{
                      background: `linear-gradient(180deg, #6090ff, ${accentColor})`,
                      boxShadow: `0 8px 18px -6px ${accentColor}99` }}
                  >
                    {ActionIcon && <ActionIcon className="h-4 w-4" />}
                    {actionLabel}
                    {actionLabel?.includes("Item") && <ChevronDown className="h-3.5 w-3.5" />}
                  </Button>
                </motion.div>
              )}
            </div>
          </div>

          {/* Right — food image with decorative italic text */}
          <div className="hidden md:flex relative w-[360px] lg:w-[420px] shrink-0 items-center justify-center overflow-hidden">
            {/* Decorative italic text */}
            {heroTag && (
              <div className="absolute left-6 top-1/2 -translate-y-1/2 z-10 text-left pointer-events-none select-none">
                <p
                  className="font-serif italic font-extrabold leading-none"
                  style={{
                    fontSize: "clamp(22px, 3vw, 32px)",
                    color: accentColor,
                    textShadow: "0 2px 8px rgba(45,91,255,0.15)" }}
                >
                  {heroTag}
                </p>
                {heroTagSub && (
                  <p
                    className="font-serif italic font-extrabold leading-none mt-1"
                    style={{
                      fontSize: "clamp(22px, 3vw, 32px)",
                      color: "#292524" }}
                  >
                    {heroTagSub}
                  </p>
                )}
              </div>
            )}

            {/* Arrow decoration */}
            {heroTag && (
              <svg
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20 pointer-events-none"
                width="60" height="60" viewBox="0 0 60 60" fill="none"
              >
                <path d="M10 50 Q30 10 50 30" stroke={accentColor} strokeWidth="2" strokeDasharray="4 3" fill="none" />
                <path d="M46 26 L50 30 L46 34" stroke={accentColor} strokeWidth="2" fill="none" />
              </svg>
            )}

            {/* Food image */}
            <img
              src={heroImage}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover opacity-90"
              style={{ maskImage: "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.7) 30%, rgba(0,0,0,1) 60%)" }}
            />

            {/* Overlay gradient from left */}
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(to right, #f8fafc 0%, #fde8d0 20%, transparent 60%)" }}
            />
          </div>
        </div>
      </motion.div>
    );
  }

  // Default variant (non-hero pages)
  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      className={
        showcase
          ? "relative overflow-hidden rounded-3xl border border-primary-200/60 bg-gradient-to-br from-white via-white to-primary-50/70 shadow-sm dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-slate-900"
          : "relative overflow-hidden rounded-3xl bg-card dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm"
      }
    >
      {(showGradientBar || showcase) && (
        <div
          className={showcase ? "h-1 w-full" : "h-1.5 w-full"}
          style={{
            background: `linear-gradient(to right, ${accentColor}, #f59e0b, #6090ff)` }}
        />
      )}

      {showcase && DecorIcon && (
        <DecorIcon
          aria-hidden="true"
          className="pointer-events-none absolute right-[24%] top-1/2 hidden h-40 w-40 -translate-y-1/2 opacity-[0.06] lg:block"
          style={{ color: accentColor }}
          strokeWidth={1.25}
        />
      )}

      <div className={`relative p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4`}>
        <div className="flex items-center gap-4">
          {Icon && (
            <span
              className={`flex shrink-0 items-center justify-center ${
                showcase
                  ? "h-12 w-12 sm:h-14 sm:w-14 rounded-2xl"
                  : "h-10 w-10 md:h-11 md:w-11 rounded-2xl"
              }`}
              style={
                iconFilled
                  ? {
                      background: `linear-gradient(145deg, #fbab4d, ${accentColor})`,
                      color: "#fff",
                      boxShadow: `0 8px 18px -6px ${accentColor}99` }
                  : {
                      backgroundColor: `${accentColor}1A`,
                      color: accentColor }
              }
            >
              <Icon className={showcase ? "h-6 w-6" : "h-5 w-5"} />
            </span>
          )}
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h1
                className={`font-bold tracking-tight text-foreground dark:text-slate-100 ${
                  showcase ? "text-2xl sm:text-[28px]" : "text-xl sm:text-2xl"
                }`}
              >
                {title}
              </h1>
              {badgeText &&
                (badgeVariant === "outline" ? (
                  <Badge
                    variant="outline"
                    className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20 font-bold text-[10px] px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-2xs"
                  >
                    {BadgeIcon && <BadgeIcon className="w-3 h-3" />}
                    {badgeText}
                  </Badge>
                ) : (
                  <Badge
                    className={`font-medium text-[10px] px-2.5 py-0.5 rounded-full flex items-center gap-1 ${
                      showcase ? "border" : ""
                    }`}
                    style={{
                      backgroundColor: `${accentColor}1A`,
                      color: accentColor,
                      borderColor: `${accentColor}33` }}
                  >
                    {BadgeIcon && <BadgeIcon className="w-3 h-3 mr-1" />}
                    {badgeText}
                  </Badge>
                ))}
            </div>
            {subtitle && (
              <p
                className={`text-muted-foreground dark:text-slate-400 ${
                  showcase ? "text-[13px] mt-1" : "text-xs mt-0.5"
                }`}
              >
                {subtitle}
              </p>
            )}
          </div>
        </div>

        <div className="relative flex flex-wrap items-center gap-2 shrink-0">
          {children}

          {onAction && (
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                type="button"
                onClick={onAction}
                style={
                  showcase
                    ? {
                        background: `linear-gradient(180deg, #6090ff, ${accentColor})`,
                        boxShadow: `0 8px 18px -6px ${accentColor}AA` }
                    : { backgroundColor: accentColor }
                }
                className={`hover:opacity-90 text-white shrink-0 gap-2 font-semibold ${
                  showcase
                    ? "h-11 md:h-12 px-6 rounded-xl text-sm"
                    : "shadow-md h-10 md:h-11 px-6 rounded-xl text-xs"
                }`}
              >
                {ActionIcon && <ActionIcon className="h-4 w-4" />}
                {actionLabel}
              </Button>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
