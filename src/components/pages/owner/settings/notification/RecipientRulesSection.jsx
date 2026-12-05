import { Controller } from "react-hook-form";
import { UserCheck, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function RecipientRulesSection({ control, register, recipientFields, appendRecipient, removeRecipient }) {
  return (
    <Card>
      <CardHeader className="p-4 sm:p-5 pb-3 bg-slate-50/50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-800 flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-base font-bold text-foreground dark:text-slate-100 flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <UserCheck className="h-4 w-4" />
            </span>
            10. Recipient Routing Rules
          </CardTitle>
          <CardDescription className="text-xs pl-[42px] -mt-1 text-muted-foreground">
            Route specific notification events directly to designated team roles.
          </CardDescription>
        </div>
        <Button
          type="button"
          onClick={() =>
            appendRecipient({
              role: "General Manager",
              event: "payment_failed",
              channel: "sms" })
          }
          className="h-8 gap-1.5 text-xs bg-primary hover:bg-[#1a40e6] text-white rounded-lg shadow-sm"
        >
          <Plus className="h-3.5 w-3.5" /> Add Routing Rule
        </Button>
      </CardHeader>

      <CardContent className="p-4 sm:p-5 space-y-3">
        {recipientFields.map((field, index) => (
          <div
            key={field.id}
            className="p-3 bg-slate-50/70 dark:bg-slate-800/40 rounded-xl border border-slate-200/60 dark:border-slate-800 flex flex-col sm:flex-row items-center gap-3"
          >
            <div className="w-full sm:w-1/3">
              <Input
                placeholder="Target Role (e.g. Kitchen Manager)"
                className="bg-card dark:bg-slate-900 h-9 text-xs border-border"
                {...register(`recipientRules.${index}.role`)}
              />
            </div>
            <div className="w-full sm:w-1/3">
              <Controller
                name={`recipientRules.${index}.event`}
                control={control}
                render={({ field: selectField }) => (
                  <Select onValueChange={selectField.onChange} value={selectField.value}>
                    <SelectTrigger className="bg-card dark:bg-slate-900 h-9 text-xs border-border">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low_stock">Low Stock Event</SelectItem>
                      <SelectItem value="delayed_order">Delayed Order Prep</SelectItem>
                      <SelectItem value="payment_failed">Failed Payment</SelectItem>
                      <SelectItem value="security_login">Security Login</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
            <div className="w-full sm:w-1/3 flex items-center gap-2">
              <Controller
                name={`recipientRules.${index}.channel`}
                control={control}
                render={({ field: selectField }) => (
                  <Select onValueChange={selectField.onChange} value={selectField.value}>
                    <SelectTrigger className="bg-card dark:bg-slate-900 h-9 text-xs border-border">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="push">Mobile Push</SelectItem>
                      <SelectItem value="sms">SMS</SelectItem>
                      <SelectItem value="email">Email</SelectItem>
                      <SelectItem value="pos_sound">POS Audio</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => removeRecipient(index)}
                className="h-9 w-9 text-slate-400 hover:text-rose-600 rounded-lg shrink-0"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

export default RecipientRulesSection;