
"use client";

import { Toaster } from "react-hot-toast";

export default function ToastProvider() {
  return (
    <Toaster
      position="bottom-right"
      reverseOrder={false}
      gutter={10}
      toastOptions={{
        duration: 3000,

        style: {
          background: "var(--toast-bg, #12304A)",
          color: "var(--toast-text, #FFFFFF)",
          borderRadius: "8px",
          padding: "14px 18px",
          fontSize: "14px",
          maxWidth: "380px",
          boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
        },

        success: {
          iconTheme: {
            primary: "#22C55E",
            secondary: "#FFFFFF",
          },
        },

        error: {
          duration: 4000,
          iconTheme: {
            primary: "#EF4444",
            secondary: "#FFFFFF",
          },
        },
      }}
    />
  );
}
