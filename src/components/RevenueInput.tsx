import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import type { ActivityType } from "@/types";
import { CA_LIMITS, TVA_THRESHOLDS } from "@/constants/taxRates";
import { formatCurrency } from "@/lib/taxCalculations";

interface Props {
  ca: number;
  activityType: ActivityType;
  onChange: (value: number) => void;
}

export function RevenueInput({ ca, activityType, onChange }: Props) {
  const caLimit = CA_LIMITS[activityType];
  const tvaThresholds = TVA_THRESHOLDS[activityType];
  const progress = Math.min((ca / caLimit) * 100, 100);

  const getStatusBadge = () => {
    if (ca === 0) return null;
    if (ca > caLimit) {
      return <Badge variant="destructive">Plafond AE dépassé</Badge>;
    }
    if (ca > caLimit * 0.9) {
      return <Badge className="bg-orange-500 text-white">Proche du plafond</Badge>;
    }
    if (ca > tvaThresholds.majore) {
      return <Badge className="bg-yellow-500 text-white">Assujetti à la TVA</Badge>;
    }
    if (ca > tvaThresholds.base) {
      return <Badge className="bg-blue-500 text-white">Proche seuil TVA</Badge>;
    }
    return <Badge variant="secondary">Franchise TVA applicable</Badge>;
  };

  const getProgressColor = () => {
    if (progress >= 100) return "bg-red-500";
    if (progress >= 90) return "bg-orange-500";
    if (progress >= 70) return "bg-yellow-500";
    return "bg-green-500";
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <Label htmlFor="ca-input">Chiffre d'affaires annuel (€)</Label>
        {getStatusBadge()}
      </div>
      <div className="relative">
        <Input
          id="ca-input"
          type="number"
          min={0}
          max={999_999}
          step={100}
          value={ca === 0 ? "" : ca}
          onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
          placeholder="Ex : 40 000"
          className="text-lg font-semibold pr-10"
        />
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">
          €
        </span>
      </div>
      {ca > 0 && (
        <div className="space-y-1">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>0 €</span>
            <span className="font-medium">{Math.round(progress)}% du plafond</span>
            <span>{formatCurrency(caLimit)}</span>
          </div>
          <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${getProgressColor()}`}
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex gap-4 text-xs text-muted-foreground pt-1">
            <span>Seuil TVA base : {formatCurrency(tvaThresholds.base)}</span>
            <span>Seuil TVA majoré : {formatCurrency(tvaThresholds.majore)}</span>
          </div>
        </div>
      )}
    </div>
  );
}
