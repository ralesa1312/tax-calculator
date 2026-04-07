import type { ActivityType } from "@/types";

// ─── Seuils de chiffre d'affaires 2025 ───────────────────────────────────────
export const CA_LIMITS: Record<ActivityType, number> = {
  bic_vente: 188_700,
  bic_services_artisanaux: 77_700,
  bic_services_commerciaux: 77_700,
  bnc_liberal_general: 77_700,
  bnc_liberal_cipav: 77_700,
};

// ─── Libellés des types d'activité ───────────────────────────────────────────
export const ACTIVITY_LABELS: Record<ActivityType, string> = {
  bic_vente: "BIC Vente (achat-revente, marchandises)",
  bic_services_artisanaux: "BIC Services artisanaux",
  bic_services_commerciaux: "BIC Services commerciaux",
  bnc_liberal_general: "BNC Professions libérales (régime général)",
  bnc_liberal_cipav: "BNC Professions libérales (CIPAV)",
};

// ─── Taux de cotisations sociales 2025 ───────────────────────────────────────
// Source : Urssaf — taux en vigueur au 1er janvier 2025
export const COTISATIONS_RATES: Record<ActivityType, number> = {
  bic_vente: 0.1241,           // 12.30% cotis + 0.10% CFP + 0.015% TFC
  bic_services_artisanaux: 0.22, // 21.20% + 0.30% CFP + 0.480% TFC
  bic_services_commerciaux: 0.2494, // 24.60% + 0.10% CFP + 0.044% TFC — hausse 2025
  bnc_liberal_general: 0.248,  // 24.60% + 0.20% CFP — hausse jan 2025
  bnc_liberal_cipav: 0.234,    // 23.20% + 0.20% CFP
};

// Réduction ACRE : 50% la première année
export const ACRE_REDUCTION = 0.5;

// ─── Taux de versement libératoire 2025 ──────────────────────────────────────
export const VERSEMENT_LIBERATOIRE_RATES: Record<ActivityType, number> = {
  bic_vente: 0.01,             // 1%
  bic_services_artisanaux: 0.017, // 1.7%
  bic_services_commerciaux: 0.017, // 1.7%
  bnc_liberal_general: 0.022, // 2.2%
  bnc_liberal_cipav: 0.022,   // 2.2%
};

// ─── Abattement forfaitaire (IR sans versement libératoire) ──────────────────
export const ABATTEMENT_RATES: Record<ActivityType, number> = {
  bic_vente: 0.71,             // 71%
  bic_services_artisanaux: 0.5, // 50%
  bic_services_commerciaux: 0.5, // 50%
  bnc_liberal_general: 0.34,  // 34%
  bnc_liberal_cipav: 0.34,    // 34%
};

// ─── Seuils de franchise en base de TVA 2025 ─────────────────────────────────
export const TVA_THRESHOLDS: Record<ActivityType, { base: number; majore: number }> = {
  bic_vente: { base: 85_000, majore: 93_500 },
  bic_services_artisanaux: { base: 37_500, majore: 41_250 },
  bic_services_commerciaux: { base: 37_500, majore: 41_250 },
  bnc_liberal_general: { base: 37_500, majore: 41_250 },
  bnc_liberal_cipav: { base: 37_500, majore: 41_250 },
};

// ─── Taux de TVA ──────────────────────────────────────────────────────────────
export const TVA_RATES = [
  { value: 20, label: "20% — Taux normal" },
  { value: 10, label: "10% — Taux intermédiaire" },
  { value: 5.5, label: "5,5% — Taux réduit" },
  { value: 2.1, label: "2,1% — Taux super-réduit" },
] as const;

// ─── Barème progressif de l'IR 2025 (revenus 2024) ───────────────────────────
export const IR_BRACKETS = [
  { min: 0, max: 11_497, rate: 0 },
  { min: 11_497, max: 29_315, rate: 0.11 },
  { min: 29_315, max: 83_823, rate: 0.30 },
  { min: 83_823, max: 180_294, rate: 0.41 },
  { min: 180_294, max: Infinity, rate: 0.45 },
];
