import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { BookOpen, Calendar, ExternalLink } from "lucide-react";

export function InfoPanel() {
  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <BookOpen className="w-4 h-4" />
            Taux 2025 — Référence officielle
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm">
          <Section title="Cotisations sociales (Urssaf)">
            <RateRow label="BIC Vente (marchandises)" rate="12,4%" />
            <RateRow label="BIC Services artisanaux" rate="22%" />
            <RateRow label="BIC Services commerciaux" rate="24,9%" new />
            <RateRow label="BNC Libérales (régime général)" rate="24,8%" new />
            <RateRow label="BNC Libérales (CIPAV)" rate="23,4%" />
          </Section>

          <Separator />

          <Section title="Versement libératoire de l'IR">
            <RateRow label="BIC Vente" rate="1,0%" />
            <RateRow label="BIC Services" rate="1,7%" />
            <RateRow label="BNC Libérales" rate="2,2%" />
            <p className="text-xs text-muted-foreground mt-1">
              Condition : RFR 2023 ≤ 29 315 €/part fiscale
            </p>
          </Section>

          <Separator />

          <Section title="Abattement forfaitaire (IR standard)">
            <RateRow label="BIC Vente" rate="71%" />
            <RateRow label="BIC Services / BNC (base min. 305 €)" rate="50% / 34%" />
          </Section>

          <Separator />

          <Section title="Seuils TVA 2025">
            <div className="space-y-1 text-xs">
              <div className="grid grid-cols-3 gap-2 font-medium text-muted-foreground pb-1">
                <span>Activité</span>
                <span>Seuil base</span>
                <span>Seuil majoré</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <span>Ventes</span>
                <span>85 000 €</span>
                <span>93 500 €</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <span>Services / BNC</span>
                <span>37 500 €</span>
                <span>41 250 €</span>
              </div>
            </div>
          </Section>

          <Separator />

          <Section title="Plafonds du régime AE 2025">
            <RateRow label="BIC Vente" rate="188 700 €/an" />
            <RateRow label="Services / BNC" rate="77 700 €/an" />
          </Section>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Calendrier déclaratif
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <CalendarItem
            period="Mensuel ou trimestriel"
            description="Déclaration et paiement des cotisations Urssaf sur autoentrepreneur.urssaf.fr"
          />
          <CalendarItem
            period="Mai–Juin"
            description="Déclaration annuelle des revenus (formulaire 2042-C-PRO si pas de versement libératoire)"
          />
          <CalendarItem
            period="31 décembre"
            description="Dépôt de la CFE initiale (formulaire 1447-C-SD) pour les créateurs"
          />
          <CalendarItem
            period="15 décembre"
            description="Paiement de la CFE (Cotisation Foncière des Entreprises)"
          />
          <CalendarItem
            period="30 septembre"
            description="Date limite pour opter pour le versement libératoire au 1er janvier suivant"
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <ExternalLink className="w-4 h-4" />
            Ressources officielles
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <ResourceLink
            label="Urssaf — Portail Auto-entrepreneur"
            url="https://www.autoentrepreneur.urssaf.fr"
          />
          <ResourceLink
            label="Impôts.gouv.fr — Professionnel"
            url="https://www.impots.gouv.fr/professionnel"
          />
          <ResourceLink
            label="Service-Public — Micro-entreprise"
            url="https://entreprendre.service-public.fr"
          />
        </CardContent>
      </Card>

      <div className="text-xs text-muted-foreground text-center p-2">
        Calculs à titre indicatif — Taux Urssaf en vigueur au 1er janvier 2025.
        Consultez un expert-comptable pour votre situation personnelle.
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <h3 className="font-semibold text-xs uppercase tracking-wide text-muted-foreground">
        {title}
      </h3>
      {children}
    </div>
  );
}

function RateRow({ label, rate, new: isNew }: { label: string; rate: string; new?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-muted-foreground">{label}</span>
      <div className="flex items-center gap-1.5">
        {isNew && <Badge className="bg-orange-500 text-white text-xs py-0">Hausse 2025</Badge>}
        <span className="font-semibold">{rate}</span>
      </div>
    </div>
  );
}

function CalendarItem({ period, description }: { period: string; description: string }) {
  return (
    <div className="flex gap-3">
      <Badge variant="outline" className="shrink-0 text-xs h-fit mt-0.5">{period}</Badge>
      <span className="text-muted-foreground">{description}</span>
    </div>
  );
}

function ResourceLink({ label, url }: { label: string; url: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-1.5 text-primary hover:underline"
    >
      <ExternalLink className="w-3 h-3" />
      {label}
    </a>
  );
}
