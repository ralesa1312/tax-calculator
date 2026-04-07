import { useState, useMemo } from "react";
import type { ActivityType, Purchase, TaxInputs, TaxResult } from "@/types";
import { calculateTaxes } from "@/lib/taxCalculations";

const DEFAULT_ACTIVITY: ActivityType = "bic_services_commerciaux";

export function useTaxCalculator() {
  const [ca, setCA] = useState<number>(0);
  const [activityType, setActivityType] = useState<ActivityType>(DEFAULT_ACTIVITY);
  const [useVersementLiberatoire, setUseVersementLiberatoire] = useState(false);
  const [hasACRE, setHasACRE] = useState(false);
  const [purchases, setPurchases] = useState<Purchase[]>([]);

  const inputs: TaxInputs = {
    ca,
    activityType,
    useVersementLiberatoire,
    hasACRE,
    purchases,
  };

  const result: TaxResult | null = useMemo(() => {
    if (ca <= 0) return null;
    return calculateTaxes(inputs);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ca, activityType, useVersementLiberatoire, hasACRE, purchases]);

  function addPurchase(purchase: Omit<Purchase, "id">) {
    setPurchases((prev) => [
      ...prev,
      { ...purchase, id: crypto.randomUUID() },
    ]);
  }

  function removePurchase(id: string) {
    setPurchases((prev) => prev.filter((p) => p.id !== id));
  }

  return {
    // state
    ca,
    activityType,
    useVersementLiberatoire,
    hasACRE,
    purchases,
    result,
    // setters
    setCA,
    setActivityType,
    setUseVersementLiberatoire,
    setHasACRE,
    addPurchase,
    removePurchase,
  };
}
