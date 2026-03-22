import { Sprout, DatabaseZap, Activity, Loader2 } from "lucide-react";
import { usePredictions, useGenerateSyntheticData } from "@/hooks/use-predictions";
import { PredictionForm } from "@/components/dashboard/PredictionForm";
import { MetricCards } from "@/components/dashboard/MetricCards";
import { PredictionCharts } from "@/components/dashboard/PredictionCharts";

export default function Dashboard() {
  const { data: predictions, isLoading } = usePredictions();
  const generateData = useGenerateSyntheticData();

  const latestPrediction = predictions && predictions.length > 0
    ? predictions[predictions.length - 1]
    : null;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top Navigation */}
      <header className="sticky top-0 z-50 glass-panel border-b border-white/20 border-t-0 border-x-0 rounded-none px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-primary/5 p-1 rounded-xl flex items-center justify-center">
            <img src="/favicon.ico" alt="AgriSmart AI Logo" className="w-8 h-8 object-contain" />
          </div>
          <div>
            <h1 className="text-xl font-bold font-display text-foreground leading-tight">AgriSmart AI</h1>
            <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Farmer Advisory System</p>
          </div>
        </div>

        <button
          onClick={() => generateData.mutate()}
          disabled={generateData.isPending}
          className="flex items-center space-x-2 px-4 py-2 rounded-lg font-semibold text-sm bg-white border-2 border-border shadow-sm hover:border-primary hover:text-primary transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {generateData.isPending ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <DatabaseZap className="w-4 h-4" />
          )}
          <span className="hidden sm:inline">
            {generateData.isPending ? "Training Models..." : "Regenerate Model Data"}
          </span>
        </button>
      </header>

      {/* Main Layout */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden relative">

        {/* Abstract Background Element */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />

        {/* Sidebar Form */}
        <aside className="w-full md:w-[380px] lg:w-[420px] flex-shrink-0 border-r border-border/50 bg-white/40 backdrop-blur-sm z-10 md:overflow-y-auto">
          <div className="p-6 md:p-8">
            <div className="mb-6">
              <h2 className="text-2xl font-bold font-display text-foreground">New Analysis</h2>
              <p className="text-muted-foreground mt-1 text-sm">Enter current field metrics to generate recommendations.</p>
            </div>
            <PredictionForm />
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8 relative z-10">
          <div className="max-w-7xl mx-auto space-y-8">

            {/* Header section for content */}
            <div>
              <h2 className="text-3xl font-bold font-display text-foreground flex items-center gap-3">
                Field Intelligence Overview
                {isLoading && <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />}
              </h2>
              <p className="text-muted-foreground mt-2">Latest AI-driven insights based on your environmental data.</p>
            </div>

            {/* Content States */}
            {isLoading ? (
              <div className="h-64 flex items-center justify-center glass-panel rounded-2xl">
                <div className="flex flex-col items-center text-muted-foreground space-y-4">
                  <Activity className="w-12 h-12 animate-pulse text-primary" />
                  <p className="font-medium font-display text-lg">Loading advisory data...</p>
                </div>
              </div>
            ) : !latestPrediction ? (
              <div className="h-64 flex flex-col items-center justify-center glass-panel rounded-2xl border-dashed border-2">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4">
                  <Sprout className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold font-display text-foreground">No analyses yet</h3>
                <p className="text-muted-foreground max-w-sm text-center mt-2">
                  Use the form on the left to input your soil and weather data, or click 'Regenerate Model Data' to generate a synthetic dataset.
                </p>
              </div>
            ) : (
              <>
                <MetricCards prediction={latestPrediction} />
                <PredictionCharts predictions={predictions || []} />
              </>
            )}

          </div>
        </main>
      </div>
    </div>
  );
}
