import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import type { ActivityType } from "@/types";
import { ACTIVITY_LABELS, CA_LIMITS } from "@/constants/taxRates";
import { formatCurrency } from "@/lib/taxCalculations";

interface Props {
  value: ActivityType;
  onChange: (value: ActivityType) => void;
}

export function ActivitySelector({ value, onChange }: Props) {
  return (
    <div className="space-y-2">
      <Label htmlFor="activity-type">Type d'activité</Label>
      <Select value={value} onValueChange={(v) => onChange(v as ActivityType)}>
        <SelectTrigger id="activity-type" className="w-full">
          <SelectValue placeholder="Sélectionner votre activité" />
        </SelectTrigger>
        <SelectContent>
          {(Object.keys(ACTIVITY_LABELS) as ActivityType[]).map((key) => (
            <SelectItem key={key} value={key}>
              <div>
                <span className="font-medium">{ACTIVITY_LABELS[key]}</span>
                <span className="ml-2 text-muted-foreground text-xs">
                  (plafond {formatCurrency(CA_LIMITS[key])}/an)
                </span>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <p className="text-xs text-muted-foreground">
        Plafond de CA annuel : <strong>{formatCurrency(CA_LIMITS[value])}</strong>
      </p>
    </div>
  );
}
