"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { usdEnabled } from "@/config/site";
import type { Currency } from "@/data/pricing";

type Ctx = { currency: Currency; setCurrency: (c: Currency) => void; usdEnabled: boolean };
const CurrencyContext = createContext<Ctx>({ currency: "LKR", setCurrency: () => {}, usdEnabled });
const KEY = "chajee.currency";

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setState] = useState<Currency>("LKR");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved === "USD" && usdEnabled) setState("USD");
    } catch {}
  }, []);

  const setCurrency = useCallback((c: Currency) => {
    if (c === "USD" && !usdEnabled) return;
    setState(c);
    try {
      localStorage.setItem(KEY, c);
    } catch {}
  }, []);

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, usdEnabled }}>{children}</CurrencyContext.Provider>
  );
}

export const useCurrency = () => useContext(CurrencyContext);
