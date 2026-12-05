import { getErrorMessage } from "@/lib/api";

/** Awaits a promise; alerts the API error message and resolves to null on failure. */
export const run = async (promise) => {
  try {
    return await promise;
  } catch (error) {
    window.alert(getErrorMessage(error));
    return null;
  }
};
