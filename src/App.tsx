import { TooltipProvider } from "@/components/ui/tooltip";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Calculator, ShoppingCart, BookOpen } from "lucide-react";

import { ActivitySelector } from "@/components/ActivitySelector";
import { RevenueInput } from "@/components/RevenueInput";
import { TaxOptions } from "@/components/TaxOptions";
import { TaxSummary } from "@/components/TaxSummary";
import { PurchaseManager } from "@/components/PurchaseManager";
import { InfoPanel } from "@/components/InfoPanel";
import { useTaxCalculator } from "@/hooks/useTaxCalculator";
import { TVA_THRESHOLDS } from "@/constants/taxRates";

export default function App() {
  const {
    ca,
    activityType,
    useVersementLiberatoire,
    hasACRE,
    purchases,
    result,
    setCA,
    setActivityType,
    setUseVersementLiberatoire,
    setHasACRE,
    addPurchase,
    removePurchase,
  } = useTaxCalculator();

  const isSubjectToTVA = ca > TVA_THRESHOLDS[activityType].majore;

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b bg-card">
          <div className="max-w-6xl mx-auto px-4 py-5">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary text-primary-foreground">
                <Calculator className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Calculateur Fiscal Auto-Entrepreneur</h1>
                <p className="text-sm text-muted-foreground">
                  Cotisations sociales, IR, TVA — Taux officiels Urssaf 2025
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Main layout */}
        <main className="max-w-6xl mx-auto px-4 py-6">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
            {/* Colonne gauche : saisie */}
            <div className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Votre situation</CardTitle>
                  <CardDescription>
                    Renseignez votre activité et votre chiffre d'affaires annuel
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-5">
                  <ActivitySelector value={activityType} onChange={setActivityType} />
                  <Separator />
                  <RevenueInput ca={ca} activityType={activityType} onChange={setCA} />
                  <Separator />
                  <TaxOptions
                    useVersementLiberatoire={useVersementLiberatoire}
                    hasACRE={hasACRE}
                    onVersementLiberatoireChange={setUseVersementLiberatoire}
                    onACREChange={setHasACRE}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-4">
                  <PurchaseManager
                    purchases={purchases}
                    isSubjectToTVA={isSubjectToTVA}
                    onAdd={addPurchase}
                    onRemove={removePurchase}
                  />
                </CardContent>
              </Card>
            </div>

            {/* Colonne droite : résultats */}
            <div>
              <Tabs defaultValue="results">
                <TabsList className="w-full mb-4">
                  <TabsTrigger value="results" className="flex-1 gap-2">
                    <Calculator className="w-4 h-4" />
                    Résultats
                  </TabsTrigger>
                  <TabsTrigger value="purchases" className="flex-1 gap-2">
                    <ShoppingCart className="w-4 h-4" />
                    Achats
                    {purchases.length > 0 && (
                      <span className="ml-1 rounded-full bg-primary text-primary-foreground text-xs px-1.5 py-0.5 leading-none">
                        {purchases.length}
                      </span>
                    )}
                  </TabsTrigger>
                  <TabsTrigger value="info" className="flex-1 gap-2">
                    <BookOpen className="w-4 h-4" />
                    Infos
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="results">
                  {result ? (
                    <TaxSummary result={result} />
                  ) : (
                    <EmptyState />
                  )}
                </TabsContent>

                <TabsContent value="purchases">
                  <Card>
                    <CardContent className="pt-4">
                      <PurchaseManager
                        purchases={purchases}
                        isSubjectToTVA={isSubjectToTVA}
                        onAdd={addPurchase}
                        onRemove={removePurchase}
                      />
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="info">
                  <InfoPanel />
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </main>
      </div>
    </TooltipProvider>
  );
}

function EmptyState() {
  return (
    <Card className="border-dashed">
      <CardContent className="py-12 text-center">
        <Calculator className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
        <h3 className="font-semibold text-lg mb-1">Entrez votre chiffre d'affaires</h3>
        <p className="text-muted-foreground text-sm max-w-xs mx-auto">
          Renseignez votre CA annuel et votre type d'activité pour voir apparaître vos charges fiscales détaillées.
        </p>
      </CardContent>
    </Card>
  );
}
