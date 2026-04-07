import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Info, TrendingDown, TrendingUp, Wallet } from "lucide-react";
import type { TaxResult } from "@/types";
import { ACTIVITY_LABELS, CA_LIMITS } from "@/constants/taxRates";
import { calculateIR, formatCurrency, formatPercent } from "@/lib/taxCalculations";

interface Props {
  result: TaxResult;
}

export function TaxSummary({ result }: Props) {
  const {
    ca,
    activityType,
    cotisationsRate,
    cotisationsAmount,
    versementLiberatoireAmount,
    useVersementLiberatoire,
    versementLiberatoireRate,
    abattementRate,
    revenuImposable,
    isSubjectToTVA,
    tvaThreshold,
    tvaCollectee,
    tvaDeduite,
    tvaNette,
    netEstime,
    cfpAmount,
    totalCharges,
    hasACRE,
  } = result;

  const irEstime = useVersementLiberatoire ? versementLiberatoireAmount : calculateIR(revenuImposable);
  const netAfterIR = ca - cotisationsAmount - (isSubjectToTVA ? tvaNette : 0) - irEstime;
  const caLimit = CA_LIMITS[activityType];
  const caUsagePercent = Math.round((ca / caLimit) * 100);

  return (
    <div className="space-y-4">
      {/* Carte résumé principal */}
      <div className="grid gap-4 sm:grid-cols-3">
        <SummaryCard
          title="Net estimé"
          value={formatCurrency(netEstime)}
          subtitle="Après cotisations et TVA"
          icon={<Wallet className="w-5 h-5" />}
          variant="primary"
        />
        <SummaryCard
          title="Total charges"
          value={formatCurrency(totalCharges)}
          subtitle={`${formatPercent(totalCharges / ca)} du CA`}
          icon={<TrendingDown className="w-5 h-5" />}
          variant="danger"
        />
        <SummaryCard
          title="Revenu imposable"
          value={formatCurrency(revenuImposable)}
          subtitle={useVersementLiberatoire ? "Versement libératoire actif" : `Abattement ${formatPercent(abattementRate)}`}
          icon={<TrendingUp className="w-5 h-5" />}
          variant="info"
        />
      </div>

      {/* Détail des cotisations sociales */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            Cotisations sociales (Urssaf)
            {hasACRE && <Badge className="bg-blue-500 text-white text-xs">ACRE -50%</Badge>}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <LineItem
            label="Taux applicable"
            value={formatPercent(cotisationsRate)}
            tooltip={hasACRE ? "Taux réduit de 50% grâce à l'ACRE (1ère année)" : `Taux 2025 pour ${ACTIVITY_LABELS[activityType]}`}
          />
          <LineItem
            label="Cotisations à payer"
            value={formatCurrency(cotisationsAmount)}
            highlight
          />
          <LineItem
            label="dont CFP (formation pro)"
            value={formatCurrency(cfpAmount)}
            muted
          />
          <Separator className="my-2" />
          <div className="text-xs text-muted-foreground">
            Déclarées mensuellement ou trimestriellement sur autoentrepreneur.urssaf.fr
          </div>
        </CardContent>
      </Card>

      {/* Impôt sur le revenu */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Impôt sur le revenu</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {useVersementLiberatoire ? (
            <>
              <LineItem
                label="Mode"
                value="Versement libératoire"
                badge={<Badge className="bg-green-500 text-white text-xs">Actif</Badge>}
              />
              <LineItem
                label="Taux VL"
                value={formatPercent(versementLiberatoireRate)}
                tooltip="Payé à l'Urssaf en même temps que les cotisations"
              />
              <LineItem
                label="Montant VL"
                value={formatCurrency(versementLiberatoireAmount)}
                highlight
              />
              <Separator className="my-2" />
              <p className="text-xs text-muted-foreground">
                Le versement libératoire solde définitivement votre IR sur ce CA.
              </p>
            </>
          ) : (
            <>
              <LineItem
                label="Abattement forfaitaire"
                value={formatPercent(abattementRate)}
                tooltip="Déduction représentant vos charges forfaitaires (minimum 305 €)"
              />
              <LineItem
                label="Revenu imposable"
                value={formatCurrency(revenuImposable)}
                tooltip="CA après abattement, ajouté aux autres revenus du foyer"
              />
              <LineItem
                label="IR estimé (barème progressif)"
                value={formatCurrency(irEstime)}
                highlight
              />
              <Separator className="my-2" />
              <p className="text-xs text-muted-foreground">
                Montant indicatif — le taux d'imposition réel dépend de l'ensemble des revenus du foyer fiscal.
              </p>
            </>
          )}
        </CardContent>
      </Card>

      {/* TVA */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            TVA
            <Badge variant={isSubjectToTVA ? "default" : "secondary"} className="text-xs">
              {isSubjectToTVA ? "Assujetti" : "Franchise en base"}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {isSubjectToTVA ? (
            <>
              <LineItem
                label="TVA collectée (20%)"
                value={formatCurrency(tvaCollectee)}
                tooltip="TVA facturée à vos clients"
              />
              <LineItem
                label="TVA déductible (achats)"
                value={formatCurrency(tvaDeduite)}
                tooltip="TVA récupérable sur vos achats professionnels"
              />
              <LineItem
                label="TVA nette à reverser"
                value={formatCurrency(tvaNette)}
                highlight
              />
            </>
          ) : (
            <div className="space-y-2">
              <p className="text-sm">
                Vous bénéficiez de la franchise en base de TVA (art. 293 B du CGI).
              </p>
              <div className="text-xs text-muted-foreground space-y-1">
                <p>• Vous ne facturez pas la TVA à vos clients</p>
                <p>• Vous ne récupérez pas la TVA sur vos achats</p>
                <p>• Mentionnez sur vos factures : <em>"TVA non applicable - art. 293 B du CGI"</em></p>
              </div>
              <div className="mt-2 p-2 rounded bg-muted text-xs">
                Seuil de franchise : {formatCurrency(tvaThreshold)}/an
                {ca > tvaThreshold * 0.8 && (
                  <span className="ml-2 text-orange-600 font-medium">⚠ Vous approchez du seuil</span>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Résumé final */}
      <Card className="border-2 border-primary/20 bg-primary/5">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Récapitulatif annuel</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <LineItem label="Chiffre d'affaires" value={formatCurrency(ca)} />
          <LineItem label="Cotisations sociales" value={`− ${formatCurrency(cotisationsAmount)}`} muted />
          {isSubjectToTVA && (
            <LineItem label="TVA nette" value={`− ${formatCurrency(tvaNette)}`} muted />
          )}
          {useVersementLiberatoire && (
            <LineItem label="Versement libératoire IR" value={`− ${formatCurrency(versementLiberatoireAmount)}`} muted />
          )}
          <Separator />
          <LineItem
            label="Net après charges sociales"
            value={formatCurrency(netEstime)}
            highlight
          />
          {!useVersementLiberatoire && (
            <LineItem
              label="IR estimé (indicatif)"
              value={`≈ − ${formatCurrency(irEstime)}`}
              muted
              tooltip="Calculé sur votre revenu AE uniquement au barème progressif. Pensez à l'ajouter à vos autres revenus."
            />
          )}
          <LineItem
            label="Net après IR estimé"
            value={formatCurrency(netAfterIR)}
            highlight
          />
          <Separator />
          <div className="flex justify-between text-xs text-muted-foreground pt-1">
            <span>Utilisation du plafond CA : {caUsagePercent}%</span>
            <span>Reste : {formatCurrency(Math.max(caLimit - ca, 0))}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// ─── Sous-composants internes ─────────────────────────────────────────────────

interface SummaryCardProps {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ReactNode;
  variant: "primary" | "danger" | "info";
}

function SummaryCard({ title, value, subtitle, icon, variant }: SummaryCardProps) {
  const colorMap = {
    primary: "text-green-600 dark:text-green-400",
    danger: "text-red-600 dark:text-red-400",
    info: "text-blue-600 dark:text-blue-400",
  };

  return (
    <Card>
      <CardContent className="pt-4">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">{title}</p>
            <p className={`text-2xl font-bold mt-1 ${colorMap[variant]}`}>{value}</p>
            <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
          </div>
          <div className={colorMap[variant]}>{icon}</div>
        </div>
      </CardContent>
    </Card>
  );
}

interface LineItemProps {
  label: string;
  value: string;
  highlight?: boolean;
  muted?: boolean;
  tooltip?: string;
  badge?: React.ReactNode;
}

function LineItem({ label, value, highlight, muted, tooltip, badge }: LineItemProps) {
  return (
    <div
      className={`flex items-center justify-between text-sm ${
        highlight ? "font-semibold" : muted ? "text-muted-foreground" : ""
      }`}
    >
      <span className="flex items-center gap-1.5">
        {label}
        {badge}
        {tooltip && (
          <Tooltip>
            <TooltipTrigger>
              <Info className="w-3.5 h-3.5 text-muted-foreground cursor-help" />
            </TooltipTrigger>
            <TooltipContent className="max-w-xs text-xs">{tooltip}</TooltipContent>
          </Tooltip>
        )}
      </span>
      <span className={highlight ? "text-primary" : ""}>{value}</span>
    </div>
  );
}
