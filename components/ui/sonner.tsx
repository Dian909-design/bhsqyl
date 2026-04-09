"use client";

import { Toaster as Sonner } from "sonner";

function Toaster(props: Record<string, unknown>) {
  return <Sonner {...props} />;
}

export { Toaster };