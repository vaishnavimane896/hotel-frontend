import { DayPicker } from "react-day-picker";
import { ChevronLeft, ChevronRight, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * shadcn Calendar (react-day-picker v9), themed with the project's primary colour.
 * Install once:  npm i react-day-picker
 */
function Calendar({ className, classNames, showOutsideDays = true, ...props }) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("p-3", className)}
      classNames={{
        root: "w-fit",
        months: "relative flex flex-col gap-4",
        month: "flex w-full flex-col gap-3",
        month_caption: "flex h-9 items-center justify-center px-9",
        caption_label: "text-sm font-semibold text-foreground",
        nav: "absolute inset-x-0 top-0 flex h-9 items-center justify-between",
        button_previous:
          "inline-flex size-9 items-center justify-center rounded-full text-foreground/70 transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-30",
        button_next:
          "inline-flex size-9 items-center justify-center rounded-full text-foreground/70 transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-30",
        month_grid: "w-full border-collapse",
        weekdays: "flex",
        weekday: "flex size-9 flex-1 items-center justify-center text-[11px] font-semibold uppercase tracking-wide text-muted-foreground sm:size-10",
        week: "mt-1 flex w-full",
        day: "group/day relative flex size-9 flex-1 items-center justify-center p-0 text-center text-sm sm:size-10",
        day_button:
          "inline-flex size-9 items-center justify-center rounded-full text-sm font-medium text-foreground transition-colors outline-none hover:bg-primary/10 hover:text-primary focus-visible:ring-3 focus-visible:ring-primary/30 group-data-[selected=true]/day:bg-primary group-data-[selected=true]/day:font-semibold group-data-[selected=true]/day:text-primary-foreground group-data-[selected=true]/day:shadow-sm group-data-[selected=true]/day:shadow-primary/30 group-data-[selected=true]/day:hover:bg-primary group-data-[selected=true]/day:hover:text-primary-foreground group-data-[disabled=true]/day:pointer-events-none sm:size-10",
        today: "[&>button]:ring-1 [&>button]:ring-primary/40 [&>button]:text-primary",
        outside: "text-muted-foreground/50 [&>button]:text-muted-foreground/50",
        disabled: "text-muted-foreground/40 [&>button]:text-muted-foreground/40 [&>button]:line-through [&>button]:decoration-1",
        hidden: "invisible",
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation, className: cls }) => {
          const Icon = orientation === "left" ? ChevronLeft : orientation === "right" ? ChevronRight : ChevronDown;
          return <Icon className={cn("size-4", cls)} />;
        },
      }}
      {...props}
    />
  );
}

export { Calendar };
