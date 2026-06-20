// src/components/ui/Toaster.tsx
"use client";

import { useEffect, useState } from "react";

type ToastMsg = { id: number; text: string; type: "success" | "error" | "info" };

let listeners: ((msg: ToastMsg) => void)[] = [];
let idCounter = 0;

export function toast(text: string, type: ToastMsg["type"] = "info") {
  const msg = { id: ++idCounter, text, type };
  listeners.forEach((fn) => fn(msg));
}

export function Toaster() {
  const [toasts, setToasts] = useState<ToastMsg[]>([]);

  useEffect(() => {
    const handler = (msg: ToastMsg) => {
      setToasts((t) => [...t, msg]);
      setTimeout(() => {
        setToasts((t) => t.filter((x) => x.id !== msg.id));
      }, 3400);
    };
    listeners.push(handler);
    return () => {
      listeners = listeners.filter((l) => l !== handler);
    };
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-[1000] flex flex-col gap-2 items-end">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`px-4 py-3 rounded-md text-sm font-medium bg-raised border shadow-lg max-w-xs ${
            t.type === "success"
              ? "border-green/30"
              : t.type === "error"
              ? "border-red/30"
              : "border-violet/30"
          }`}
        >
          {t.text}
        </div>
      ))}
    </div>
  );
}
