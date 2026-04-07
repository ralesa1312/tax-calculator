export type ActivityType =
  | "bic_vente"
  | "bic_services_artisanaux"
  | "bic_services_commerciaux"
  | "bnc_liberal_general"
  | "bnc_liberal_cipav";

export type TVARate = 20 | 10 | 5.5 | 2.1;

export interface Purchase {
  id: string;
  description: string;
  amountHT: number;
  tvaRate: TVARate;
}

export interface TaxResult {
  ca: number;
  activityType: ActivityType;
  // Cotisations sociales
  cotisationsRate: number;
  cotisationsAmount: number;
  // Versement libératoire
  versementLiberatoireRate: number;
  versementLiberatoireAmount: number;
  useVersementLiberatoire: boolean;
  // Impôt sur le revenu (si pas versement libératoire)
  abattementRate: number;
  revenuImposable: number;
  // TVA
  isSubjectToTVA: boolean;
  tvaThreshold: number;
  tvaCollectee: number;
  tvaDeduite: number;
  tvaNette: number;
  // Net estimé
  netEstime: number;
  // Formation professionnelle
  cfpRate: number;
  cfpAmount: number;
  // Total charges
  totalCharges: number;
  // ACRE
  hasACRE: boolean;
}

export interface TaxInputs {
  ca: number;
  activityType: ActivityType;
  useVersementLiberatoire: boolean;
  hasACRE: boolean;
  purchases: Purchase[];
}
