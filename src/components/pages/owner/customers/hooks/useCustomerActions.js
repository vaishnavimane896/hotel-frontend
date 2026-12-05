import { getErrorMessage } from "@/lib/api";

export default function useCustomerActions({
  createCustomer,
  deleteCustomer,
  setActionError,
  setSelectedCustomer,
  updateCustomer,
}) {
  const handleSaveCustomer = async (customerData) => {
    const payload = {
      firstName: customerData.firstName,
      lastName: customerData.lastName || "",
      phone: (customerData.phone || "").trim(),
      email: (customerData.email || "").trim().toLowerCase(),
      birthday: customerData.birthday || "",
      gender: customerData.gender || "",
      preferredLanguage: customerData.preferredLanguage || "",
      notes: customerData.notes || "",
      status: customerData.status || "Active",
      customerType: customerData.customerType || "New",
      tags: customerData.tags || [],
    };
    try {
      if (customerData.id) await updateCustomer.mutateAsync({ id: customerData.id, ...payload });
      else await createCustomer.mutateAsync(payload);
      return undefined;
    } catch (error) {
      return getErrorMessage(error, "Could not save the customer.");
    }
  };

  const handleDeleteCustomer = async (id) => {
    if (!window.confirm("Delete this customer profile? Historical orders will be kept without the profile link.")) return;
    setActionError("");
    try {
      await deleteCustomer.mutateAsync(id);
      setSelectedCustomer((cur) => (cur?.id === id ? null : cur));
    } catch (error) {
      setActionError(getErrorMessage(error, "Could not delete the customer."));
    }
  };

  return { handleSaveCustomer, handleDeleteCustomer };
}
