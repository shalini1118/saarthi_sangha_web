import React, { useEffect } from "react";

interface SnackbarProps {
  message: string;
  duration?: number; // in ms
  onClose: () => void;
  type?: "success" | "error"; // optional type
}

export default function Snackbar({ message, duration = 3000, onClose, type = "success" }: SnackbarProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [message, duration, onClose]);

  if (!message) return null;

  const bgColor = type === "error" ? "bg-red-600" : "bg-green-600";

  return (
    <div className={`fixed top-5 right-5 ${bgColor} text-white px-4 py-2 rounded shadow-lg z-50`}>
      {message}
    </div>
  );
}
