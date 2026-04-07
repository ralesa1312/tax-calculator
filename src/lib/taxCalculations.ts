import type { TaxInputs, TaxResult, Purchase } from "@/types";
import {
  COTISATIONS_RATES,
  VERSEMENT_LIBERATOIRE_RATES,
  ABATTEMENT_RATES,
  TVA_THRESHOLDS,
  ACRE_REDUCTION,
  IR_BRACKETS,
} from "@/constants/taxRates";

/**
 * Calcule l'impôt sur le revenu selon le barème progressif.
 * Le revenu imposable est la part du CA après abattement forfaitaire,
 * ajoutée au revenu foyer. Ici on calcule uniquement sur le revenu AE.
 */
export function calculateIR(revenuImposable: number): number {
  let impot = 0;
  for (const bracket of IR_BRACKETS) {
    if (revenuImposable <= bracket.min) break;
    const taxable = Math.min(revenuImposable, bracket.max) - bracket.min;
    impot += taxable * bracket.rate;
  }
  return impot;
}

/**
 * Calcule la TVA collectée sur les ventes (si assujetti à la TVA).
 * Ici le CA saisi est HT si assujetti, sinon c'est le CA encaissé.
 */
export function calculateTVACollectee(
  caHT: number,
  tvaRate: number
): number {
  return caHT * (tvaRate / 100);
}

/**
 * Calcule la TVA récupérable sur les achats professionnels.
 */
export function calculateTVADeduite(purchases: Purchase[]): number {
  return purchases.reduce((total, purchase) => {
    const tva = purchase.amountHT * (purchase.tvaRate / 100);
    return total + tva;
  }, 0);
}

/**
 * Calcul principal — retourne toutes les informations fiscales.
 */
export function calculateTaxes(inputs: TaxInputs): TaxResult {
  const { ca, activityType, useVersementLiberatoire, hasACRE, purchases } = inputs;

  const tvaSeuils = TVA_THRESHOLDS[activityType];
  const isSubjectToTVA = ca > tvaSeuils.majore;

  // ── Cotisations sociales ──────────────────────────────────────────────────
  const baseRate = COTISATIONS_RATES[activityType];
  const cotisationsRate = hasACRE ? baseRate * (1 - ACRE_REDUCTION) : baseRate;
  const cotisationsAmount = ca * cotisationsRate;

  // ── Versement libératoire ─────────────────────────────────────────────────
  const versementLiberatoireRate = VERSEMENT_LIBERATOIRE_RATES[activityType];
  const versementLiberatoireAmount = useVersementLiberatoire
    ? ca * versementLiberatoireRate
    : 0;

  // ── Abattement et IR (si pas de versement libératoire) ───────────────────
  const abattementRate = ABATTEMENT_RATES[activityType];
  const abattementMin = 305;
  const abattement = Math.max(ca * abattementRate, abattementMin);
  const revenuImposable = useVersementLiberatoire ? 0 : Math.max(ca - abattement, 0);

  // ── TVA ───────────────────────────────────────────────────────────────────
  // TVA collectée sur le CA HT (20% taux normal par défaut si assujetti)
  const tvaRate = 20;
  const tvaCollectee = isSubjectToTVA ? calculateTVACollectee(ca, tvaRate) : 0;
  const tvaDeduite = isSubjectToTVA ? calculateTVADeduite(purchases) : 0;
  const tvaNette = Math.max(tvaCollectee - tvaDeduite, 0);

  // ── CFP (inclus dans le taux de cotisations, affiché séparément) ─────────
  const cfpRates: Record<typeof activityType, number> = {
    bic_vente: 0.001,
    bic_services_artisanaux: 0.003,
    bic_services_commerciaux: 0.001,
    bnc_liberal_general: 0.002,
    bnc_liberal_cipav: 0.002,
  };
  const cfpRate = cfpRates[activityType];
  const cfpAmount = ca * cfpRate;

  // ── Total des charges ─────────────────────────────────────────────────────
  const totalCharges =
    cotisationsAmount + versementLiberatoireAmount + tvaNette;

  // ── Net estimé ────────────────────────────────────────────────────────────
  const netEstime = ca - totalCharges;

  return {
    ca,
    activityType,
    cotisationsRate,
    cotisationsAmount,
    versementLiberatoireRate,
    versementLiberatoireAmount,
    useVersementLiberatoire,
    abattementRate,
    revenuImposable,
    isSubjectToTVA,
    tvaThreshold: tvaSeuils.base,
    tvaCollectee,
    tvaDeduite,
    tvaNette,
    netEstime,
    cfpRate,
    cfpAmount,
    totalCharges,
    hasACRE,
  };
}

/**
 * Formate un montant en euros.
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Formate un taux en pourcentage.
 */
export function formatPercent(rate: number): string {
  return new Intl.NumberFormat("fr-FR", {
    style: "percent",
    minimumFractionDigits: 1,
    maximumFractionDigits: 2,
  }).format(rate);
}
