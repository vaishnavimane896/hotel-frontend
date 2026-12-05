import { Button } from "@/components/ui/button";
import {
  Image as ImageIcon,
  Store,
  Upload,
  X,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import SectionCard from "@/components/pages/owner/settings/SectionCard";

export default function VisualBrandingSection({
  coverInputRef,
  coverPreview,
  handleCoverChange,
  handleLogoChange,
  logoInputRef,
  logoPreview,
  removeCover,
  removeLogo,
}) {
  return (
    <SectionCard index="02" title="Visual Branding &amp; Assets" desc="Upload your restaurant logo, cover banner, and other visual assets." art={ImageIcon}>
    <div className="">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Hidden File Inputs */}
                    <Input
                      type="file"
                      ref={logoInputRef}
                      onChange={handleLogoChange}
                      accept="image/*"
                      className="hidden"
                    />
                    <Input
                      type="file"
                      ref={coverInputRef}
                      onChange={handleCoverChange}
                      accept="image/*"
                      className="hidden"
                    />

                    {/* Store Logo Dropzone */}
                    <div className="space-y-2 md:col-span-1">
                      <Label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Store Logo
                      </Label>
                      <div
                        onClick={() => logoInputRef.current?.click()}
                        className="group relative border-2 border-dashed border-border dark:border-slate-800 hover:border-primary-500 rounded-2xl p-4 flex flex-col items-center justify-center bg-slate-50/50 hover:bg-primary-50/10 dark:bg-slate-950/40 transition-all h-44 cursor-pointer overflow-hidden"
                      >
                        {logoPreview ? (
                          <>
                            <img
                              src={logoPreview}
                              alt="Store Logo Preview"
                              className="h-full w-full object-cover rounded-xl"
                            />
                            <Button
                              type="button"
                              size="icon-sm"
                              aria-label="Remove image"
                              onClick={removeLogo}
                              className="absolute top-2 right-2 z-10 rounded-full bg-slate-900/70 text-white transition-colors hover:bg-slate-900"
                            >
                              <X className="h-3.5 w-3.5" />
                            </Button>
                          </>
                        ) : (
                          <>
                            <div className="h-12 w-12 rounded-2xl bg-primary-100 dark:bg-primary-950/60 text-primary flex items-center justify-center font-bold text-lg mb-2 shadow-xs group-hover:scale-105 transition-transform">
                              <Store className="h-5 w-5" />
                            </div>
                            <p className="text-xs font-semibold text-foreground dark:text-slate-200">
                              Upload Store Logo
                            </p>
                            <p className="text-[10px] text-slate-400 mt-1">
                              1:1 Square • PNG or SVG
                            </p>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Cover Banner Dropzone */}
                    <div className="space-y-2 md:col-span-2">
                      <Label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Cover Banner
                      </Label>
                      <div
                        onClick={() => coverInputRef.current?.click()}
                        className="group relative border-2 border-dashed border-border dark:border-slate-800 hover:border-primary-500 rounded-2xl p-4 flex flex-col items-center justify-center bg-slate-50/50 hover:bg-primary-50/10 dark:bg-slate-950/40 transition-all h-44 cursor-pointer overflow-hidden"
                      >
                        {coverPreview ? (
                          <>
                            <img
                              src={coverPreview}
                              alt="Cover Banner Preview"
                              className="h-full w-full object-cover rounded-xl"
                            />
                            <Button
                              type="button"
                              size="icon-sm"
                              aria-label="Remove image"
                              onClick={removeCover}
                              className="absolute top-2 right-2 z-10 rounded-full bg-slate-900/70 text-white transition-colors hover:bg-slate-900"
                            >
                              <X className="h-3.5 w-3.5" />
                            </Button>
                          </>
                        ) : (
                          <div className="absolute inset-0 bg-slate-100 dark:bg-slate-800/50 flex items-center justify-center">
                            <div className="text-center p-4">
                              <div className="h-9 w-9 rounded-full bg-card dark:bg-slate-900 border border-border dark:border-slate-700 flex items-center justify-center mx-auto mb-2 shadow-xs group-hover:scale-110 transition-transform">
                                <Upload className="h-4 w-4 text-slate-600 dark:text-slate-400 group-hover:text-primary" />
                              </div>
                              <p className="text-xs font-semibold text-foreground dark:text-slate-200">
                                Upload Header Cover Banner
                              </p>
                              <p className="text-[10px] text-slate-400 mt-0.5">
                                Recommended 1200 x 400px (16:9 ratio)
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
    </SectionCard>
  );
}
