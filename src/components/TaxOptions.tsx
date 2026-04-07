import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Info } from "lucide-react";

interface Props {
  useVersementLiberatoire: boolean;
  hasACRE: boolean;
  onVersementLiberatoireChange: (value: boolean) => void;
  onACREChange: (value: boolean) => void;
}

export function TaxOptions({
  useVersementLiberatoire,
  hasACRE,
  onVersementLiberatoireChange,
  onACREChange,
}: Props) {
  return (
    <div className="space-y-3">
      <Label className="text-sm font-semibold">Options fiscales</Label>
      <div className="space-y-3">
        <OptionRow
          id="versement-liberatoire"
          checked={useVersementLiberatoire}
          onChange={onVersementLiberatoireChange}
          label="Versement libératoire de l'IR"
          badge={useVersementLiberatoire ? <Badge className="bg-green-500 text-white text-xs">Actif</Badge> : null}
          tooltip="Paiement de l'impôt sur le revenu directement à l'Urssaf lors des déclarations (1%, 1,7% ou 2,2% selon l'activité). Nécessite un revenu fiscal de référence ≤ 29 315 €/part pour 2025."
        />
        <OptionRow
          id="acre"
          checked={hasACRE}
          onChange={onACREChange}
          label="ACRE — Aide à la création (1ère année)"
          badge={hasACRE ? <Badge className="bg-blue-500 text-white text-xs">-50%</Badge> : null}
          tooltip="Réduction de 50% sur les cotisations sociales pendant les 12 premiers mois d'activité pour les créateurs éligibles (demandeurs d'emploi, jeunes de moins de 26 ans, etc.)."
        />
      </div>
    </div>
  );
}

interface OptionRowProps {
  id: string;
  checked: boolean;
  onChange: (value: boolean) => void;
  label: string;
  badge: React.ReactNode;
  tooltip: string;
}

function OptionRow({ id, checked, onChange, label, badge, tooltip }: OptionRowProps) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-lg border bg-card hover:bg-muted/50 transition-colors">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="w-4 h-4 accent-primary cursor-pointer"
      />
      <Label htmlFor={id} className="flex-1 cursor-pointer text-sm">
        {label}
      </Label>
      {badge}
      <Tooltip>
        <TooltipTrigger>
          <Info className="w-4 h-4 text-muted-foreground cursor-help shrink-0" />
        </TooltipTrigger>
        <TooltipContent className="max-w-xs text-sm">
          {tooltip}
        </TooltipContent>
      </Tooltip>
    </div>
  );
}
