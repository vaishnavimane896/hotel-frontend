import * as React from "react";
import { AnimatePresence } from "motion/react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import TableDetailsHeader from "./details/TableDetailsHeader";
import TableReadView from "./details/TableReadView";
import TableEditForm from "./details/TableEditForm";
import TableDetailsFooter from "./details/TableDetailsFooter";

export default function TableDetailsSheet({
  table,
  open,
  onClose,
  onSave,
  onDelete,
  sections,
  isEditMode,
  setIsEditMode,
}) {
  const [formData, setFormData] = React.useState({});

  React.useEffect(() => {
    if (table) {
      setFormData(table);
    }
  }, [table]);

  if (!table) return null;

  const currentStatus = formData.status || table.status;

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    setIsEditMode(false);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="w-full sm:max-w-lg p-0 flex flex-col gap-0 bg-card border border-border/80 rounded-[28px] overflow-hidden shadow-2xl max-h-[88vh]">
        <TableDetailsHeader
          table={table}
          formData={formData}
          isEditMode={isEditMode}
          currentStatus={currentStatus}
        />

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          <AnimatePresence mode="wait">
            {!isEditMode ? (
              <TableReadView table={table} onSave={onSave} />
            ) : (
              <TableEditForm
                formData={formData}
                sections={sections}
                onSubmit={handleFormSubmit}
                onChange={handleInputChange}
              />
            )}
          </AnimatePresence>
        </div>

        <TableDetailsFooter
          table={table}
          isEditMode={isEditMode}
          setIsEditMode={setIsEditMode}
          onDelete={onDelete}
          onClose={onClose}
        />
      </DialogContent>
    </Dialog>
  );
}
