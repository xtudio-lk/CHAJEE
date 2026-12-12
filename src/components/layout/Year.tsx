"use client";
import { useEffect, useState } from "react";

/** Dynamic copyright year (build year first, then the visitor's current year). */
export function Year() {
  const [y, setY] = useState(() => new Date().getFullYear());
  useEffect(() => setY(new Date().getFullYear()), []);
  return <span suppressHydrationWarning>{y}</span>;
}
