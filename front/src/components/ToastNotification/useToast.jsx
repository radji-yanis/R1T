import { useMemo } from "react";
import { Toast } from "@base-ui/react/toast";

export function useToast() {
  const toastManager = Toast.useToastManager();

  return useMemo(
    () => ({
      success: ({ title = "Succès", message = null }) =>
        toastManager.add({ title, description: message, type: "success" }),
      error: ({ title = "Erreur", message = null }) =>
        toastManager.add({ title, description: message, type: "error" }),
    }),
    [toastManager],
  );
}
