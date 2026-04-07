import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Trash2, PlusCircle, ShoppingCart } from "lucide-react";
import type { Purchase, TVARate } from "@/types";
import { TVA_RATES } from "@/constants/taxRates";
import { formatCurrency } from "@/lib/taxCalculations";

interface Props {
  purchases: Purchase[];
  isSubjectToTVA: boolean;
  onAdd: (purchase: Omit<Purchase, "id">) => void;
  onRemove: (id: string) => void;
}

const DEFAULT_FORM: { description: string; amountHT: string; tvaRate: string } = {
  description: "",
  amountHT: "",
  tvaRate: "20",
};

export function PurchaseManager({ purchases, isSubjectToTVA, onAdd, onRemove }: Props) {
  const [form, setForm] = useState(DEFAULT_FORM);

  const totalHT = purchases.reduce((sum, p) => sum + p.amountHT, 0);
  const totalTVA = purchases.reduce((sum, p) => sum + p.amountHT * (p.tvaRate / 100), 0);
  const totalTTC = totalHT + totalTVA;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const amountHT = parseFloat(form.amountHT);
    if (!form.description || isNaN(amountHT) || amountHT <= 0) return;

    onAdd({
      description: form.description,
      amountHT,
      tvaRate: parseFloat(form.tvaRate) as TVARate,
    });
    setForm(DEFAULT_FORM);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <ShoppingCart className="w-4 h-4 text-muted-foreground" />
        <span className="font-semibold text-sm">Achats professionnels</span>
        {!isSubjectToTVA && (
          <Badge variant="secondary" className="text-xs ml-auto">
            TVA non récupérable (franchise)
          </Badge>
        )}
      </div>

      {!isSubjectToTVA && (
        <div className="rounded-lg bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 p-3 text-xs text-blue-700 dark:text-blue-400">
          Vous bénéficiez de la franchise en base de TVA : vous ne pouvez pas récupérer la TVA sur vos achats.
          Saisissez vos achats TTC pour garder une trace de vos dépenses professionnelles.
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="sm:col-span-1 space-y-1">
            <Label className="text-xs">Description</Label>
            <Input
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Ex : Matériel, logiciel..."
              className="text-sm"
            />
          </div>
          <div className="space-y-1">
            <Label className="text-xs">Montant HT (€)</Label>
            <Input
              type="number"
              min={0}
              step={0.01}
              value={form.amountHT}
              onChange={(e) => setForm({ ...form, amountHT: e.target.value })}
              placeholder="0.00"
              className="text-sm"
            />
          </div>
          <div className="space-y-1">
            <Label className="text-xs">Taux TVA</Label>
            <Select
              value={form.tvaRate}
              onValueChange={(v) => setForm({ ...form, tvaRate: v ?? form.tvaRate })}
            >
              <SelectTrigger className="text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {TVA_RATES.map((r) => (
                  <SelectItem key={r.value} value={String(r.value)}>
                    {r.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <Button type="submit" size="sm" className="w-full gap-2">
          <PlusCircle className="w-4 h-4" />
          Ajouter l'achat
        </Button>
      </form>

      {purchases.length > 0 && (
        <>
          <Separator />
          <div className="space-y-2">
            {purchases.map((purchase) => {
              const tvaAmount = purchase.amountHT * (purchase.tvaRate / 100);
              return (
                <div
                  key={purchase.id}
                  className="flex items-center justify-between rounded-lg border p-3 text-sm bg-card"
                >
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{purchase.description}</p>
                    <div className="flex gap-3 text-xs text-muted-foreground mt-0.5">
                      <span>HT : {formatCurrency(purchase.amountHT)}</span>
                      <span>TVA ({purchase.tvaRate}%) : {formatCurrency(tvaAmount)}</span>
                      <span>TTC : {formatCurrency(purchase.amountHT + tvaAmount)}</span>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onRemove(purchase.id)}
                    className="shrink-0 text-destructive hover:text-destructive ml-2"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              );
            })}
          </div>

          <Separator />
          <div className="rounded-lg bg-muted p-3 text-sm space-y-1">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total HT :</span>
              <span className="font-medium">{formatCurrency(totalHT)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total TVA :</span>
              <span className="font-medium text-green-600">{formatCurrency(totalTVA)}</span>
            </div>
            <div className="flex justify-between font-semibold border-t pt-1 mt-1">
              <span>Total TTC :</span>
              <span>{formatCurrency(totalTTC)}</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
