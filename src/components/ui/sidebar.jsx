import * as React from "react";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./tooltip";
import { useIsMobile } from "@/hooks/use-mobile";
import { useSidebar, SidebarContext } from "@/hooks/use-sidebar";
function SidebarProvider({
  defaultOpen = true,
  open: openProp,
  onOpenChange: setOpenProp,
  className,
  style,
  children,
  ...props
}) {
  const isMobile = useIsMobile();
  const [openMobile, setOpenMobile] = React.useState(false);
  // Internal uncontrolled state
  const [_open, _setOpen] = React.useState(defaultOpen);
  const open = openProp ?? _open;
  const setOpen = React.useCallback(
    (value) => {
      const openState = typeof value === "function" ? value(open) : value;
      if (setOpenProp) {
        setOpenProp(openState);
      } else {
        _setOpen(openState);
      }
    },
    [setOpenProp, open],
  );
  const toggleSidebar = React.useCallback(() => {
    return isMobile ? setOpenMobile((prev) => !prev) : setOpen((prev) => !prev);
  }, [isMobile, setOpen]);
  // Keyboard shortcut Ctrl+B or Cmd+B to toggle sidebar
  React.useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "b" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        toggleSidebar();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleSidebar]);
  const state = open ? "expanded" : "collapsed";
  const contextValue = React.useMemo(
    () => ({
      state,
      open,
      setOpen,
      isMobile,
      openMobile,
      setOpenMobile,
      toggleSidebar,
    }),
    [state, open, setOpen, isMobile, openMobile, setOpenMobile, toggleSidebar],
  );
  return (
    <SidebarContext.Provider value={contextValue}>
      <TooltipProvider delay={100}>
        <div
          data-state={state}
          data-collapsible={state === "collapsed" ? "icon" : ""}
          className={className}
          style={style}
          {...props}
        >
          {children}
        </div>
      </TooltipProvider>
    </SidebarContext.Provider>
  );
}
const Sidebar = React.forwardRef(
  ({ className, collapsible = "icon", children, ...props }, ref) => {
    const { state, openMobile, setOpenMobile, isMobile } = useSidebar();
    return (
      <>
        {/* Mobile Backdrop */}
        {isMobile && openMobile && (
          <div
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs lg:hidden animate-in fade-in duration-200"
            onClick={() => setOpenMobile(false)}
            aria-hidden="true"
          />
        )}

        <aside
          ref={ref}
          data-state={state}
          data-collapsible={state === "collapsed" ? collapsible : ""}
          className={cn(
            "group group/sidebar fixed inset-y-0 left-0 z-50 bg-card dark:bg-[#0f172a] border-r border-border/80 flex flex-col transition-all duration-300 ease-in-out lg:sticky lg:top-0 lg:h-screen lg:shrink-0",
            // Mobile state
            isMobile
              ? openMobile
                ? "translate-x-0 w-72 shadow-2xl"
                : "-translate-x-full w-72"
              : // Desktop state
                state === "collapsed"
                ? "w-[4.5rem]"
                : "w-72",
            className,
          )}
          {...props}
        >
          {children}
        </aside>
      </>
    );
  },
);
Sidebar.displayName = "Sidebar";
const SidebarHeader = React.forwardRef(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      data-slot="sidebar-header"
      className={cn("p-4 border-b border-border/50 shrink-0", className)}
      {...props}
    />
  );
});
SidebarHeader.displayName = "SidebarHeader";
const SidebarContent = React.forwardRef(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      data-slot="sidebar-content"
      className={cn(
        "flex-1 overflow-y-auto px-3 py-3 space-y-5 scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden font-sans",
        className,
      )}
      {...props}
    />
  );
});
SidebarContent.displayName = "SidebarContent";
const SidebarGroup = React.forwardRef(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      data-slot="sidebar-group"
      className={cn("space-y-1", className)}
      {...props}
    />
  );
});
SidebarGroup.displayName = "SidebarGroup";
const SidebarGroupLabel = React.forwardRef(({ className, ...props }, ref) => {
  const { state } = useSidebar();
  if (state === "collapsed") return null;
  return (
    <div
      ref={ref}
      data-slot="sidebar-group-label"
      className={cn(
        "px-3 pb-2 text-[10px] font-semibold tracking-wider text-muted-foreground uppercase font-mono transition-opacity duration-200",
        className,
      )}
      {...props}
    />
  );
});
SidebarGroupLabel.displayName = "SidebarGroupLabel";
const SidebarGroupContent = React.forwardRef(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      data-slot="sidebar-group-content"
      className={cn("space-y-1", className)}
      {...props}
    />
  );
});
SidebarGroupContent.displayName = "SidebarGroupContent";
const SidebarMenu = React.forwardRef(({ className, ...props }, ref) => {
  return (
    <ul
      ref={ref}
      data-slot="sidebar-menu"
      className={cn("space-y-1 list-none p-0 m-0", className)}
      {...props}
    />
  );
});
SidebarMenu.displayName = "SidebarMenu";
const SidebarMenuItem = React.forwardRef(({ className, ...props }, ref) => {
  return (
    <li
      ref={ref}
      data-slot="sidebar-menu-item"
      className={cn("relative list-none", className)}
      {...props}
    />
  );
});
SidebarMenuItem.displayName = "SidebarMenuItem";
const SidebarMenuButton = React.forwardRef(
  ({ className, isActive, tooltip, children, ...props }, ref) => {
    const { state, isMobile } = useSidebar();
    const isCollapsed = state === "collapsed" && !isMobile;
    const button = (
      <Button
        ref={ref}
        variant="ghost"
        data-slot="sidebar-menu-button"
        data-active={isActive}
        className={cn(
          "group relative w-full h-auto flex items-center rounded-xl text-left transition-all duration-150 cursor-pointer font-normal",
          isCollapsed
            ? "justify-center px-0 py-2.5 h-10 w-10 mx-auto"
            : "justify-start gap-3 px-3 py-2.5",
          isActive
            ? "bg-primary/10 text-primary font-semibold border border-primary/20 shadow-2xs hover:bg-primary/15 hover:text-primary"
            : "text-muted-foreground hover:text-foreground hover:bg-foreground/4",
          className,
        )}
        {...props}
      >
        {/* Active Accent Indicator (only shown in expanded mode) */}
        {isActive && !isCollapsed && (
          <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-primary" />
        )}
        {children}
      </Button>
    );
    if (isCollapsed && tooltip) {
      return (
        <Tooltip>
          <TooltipTrigger render={button} />
          <TooltipContent
            side="right"
            sideOffset={12}
            className="font-sans text-xs font-medium px-2.5 py-1 rounded-md shadow-md bg-popover text-popover-foreground border border-border z-50 animate-in fade-in-0 zoom-in-95"
          >
            {tooltip}
          </TooltipContent>
        </Tooltip>
      );
    }
    return button;
  },
);
SidebarMenuButton.displayName = "SidebarMenuButton";
const SidebarFooter = React.forwardRef(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      data-slot="sidebar-footer"
      className={cn(
        "relative p-3 border-t border-border/60 bg-slate-50/50 dark:bg-[#0b1120]/50 shrink-0",
        className,
      )}
      {...props}
    />
  );
});
SidebarFooter.displayName = "SidebarFooter";
const SidebarTrigger = React.forwardRef(
  (
    {
      className,
      collapseText = "Collapse sidebar",
      expandText = "Expand sidebar",
      onClick,
      ...props
    },
    ref,
  ) => {
    const { toggleSidebar, state } = useSidebar();
    const isCollapsed = state === "collapsed";
    const label = isCollapsed ? expandText : collapseText;
    return (
      <Button
        ref={ref}
        type="button"
        variant="ghost"
        size="icon"
        onClick={(e) => {
          toggleSidebar();
          onClick?.(e);
        }}
        title={`${label} (Ctrl+B)`}
        aria-label={label}
        data-slot="sidebar-trigger"
        className={cn(
          "h-8 w-8 rounded-lg text-muted-foreground hover:text-foreground hover:bg-foreground/5 transition-colors cursor-pointer shrink-0",
          className,
        )}
        {...props}
      >
        {isCollapsed ? (
          <PanelLeftOpen className="w-4 h-4" />
        ) : (
          <PanelLeftClose className="w-4 h-4" />
        )}
      </Button>
    );
  },
);
SidebarTrigger.displayName = "SidebarTrigger";
const SidebarInset = React.forwardRef(({ className, ...props }, ref) => {
  return (
    <main
      ref={ref}
      data-slot="sidebar-inset"
      className={cn("flex-1 min-w-0 flex flex-col", className)}
      {...props}
    />
  );
});
SidebarInset.displayName = "SidebarInset";
const SidebarRail = React.forwardRef(({ className, ...props }, ref) => {
  const { toggleSidebar } = useSidebar();
  return (
    <button
      ref={ref}
      data-sidebar="rail"
      data-slot="sidebar-rail"
      aria-label="Toggle Sidebar"
      tabIndex={-1}
      onClick={toggleSidebar}
      title="Toggle Sidebar"
      className={cn(
        "absolute inset-y-0 z-20 hidden w-4 -translate-x-1/2 transition-all ease-linear after:absolute after:inset-y-0 after:left-1/2 after:w-0.5 hover:after:bg-border group-data-[side=left]:-right-4 group-data-[side=right]:left-0 sm:flex cursor-pointer",
        className,
      )}
      {...props}
    />
  );
});
SidebarRail.displayName = "SidebarRail";
export {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
  SidebarInset,
  SidebarRail,
  useSidebar,
};
