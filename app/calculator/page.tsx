"use client";

import { StickyHeader } from "@/components/Layout/StickyHeader";
import { CalculatorProvider, useCalculator } from "@/hooks/useCalculator";
import { ApplianceCard } from "@/components/Calculator/ApplianceCard";
import { ResultsDash } from "@/components/Calculator/ResultsDash";
import { PrintManifest } from "@/components/Calculator/PrintManifest";
import { APPLIANCE_PRESETS } from "@/lib/presets";
import { Plus, Download } from "lucide-react";
import { v4 as uuidv4 } from "uuid";
import { useEffect } from "react";

function CalculatorApp() {
  const { state, dispatch } = useCalculator();

  // Auto-calculate when appliances change
  useEffect(() => {
    dispatch({ type: 'CALCULATE' });
  }, [state.appliances, dispatch]);

  const handleAddCustomLoad = () => {
    dispatch({
      type: 'ADD_APPLIANCE',
      payload: {
        id: uuidv4(),
        category: 'Custom',
        label: 'New Load',
        watts: 100,
        surge_watts: 100,
        quantity: 1,
        hours_per_day: 4
      }
    });
  };

  return (
    <>
      <PrintManifest state={state} />
      <div className="min-h-screen bg-background flex flex-col overflow-x-hidden print:hidden">
        <StickyHeader />

        <main className="flex-grow flex flex-col lg:flex-row max-w-7xl mx-auto w-full p-4 sm:p-6 lg:p-8 gap-8">

          {/* Left Column: Appliances Grid */}
          <div className="flex-1 flex flex-col gap-6">

            {/* Grid of Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {state.appliances.map(app => (
                <ApplianceCard
                  key={app.id}
                  appliance={app}
                  onUpdate={(updated) => dispatch({ type: "UPDATE_APPLIANCE", payload: updated })}
                  onRemove={(id) => dispatch({ type: "REMOVE_APPLIANCE", payload: id })}
                />
              ))}

              {/* Load Template Card */}
              <div className="group relative bg-surface border-2 border-dashed border-foreground p-5 rounded-lg flex flex-col items-center justify-center text-center hover:bg-white transition-colors min-h-[220px]">
                <div className="w-12 h-12 bg-white border-2 border-foreground rounded-full flex items-center justify-center mb-3 shadow-hard-sm group-hover:shadow-hard group-hover:-translate-y-1 transition-all">
                  <Download className="text-2xl" />
                </div>
                <h3 className="text-lg font-bold uppercase font-display mb-3">Load Template</h3>
                <select
                  className="bg-transparent border-2 border-foreground p-2 text-xs font-bold uppercase w-full cursor-pointer hover:bg-primary/10 transition-colors focus:ring-0 focus:outline-none"
                  onChange={(e) => {
                    const preset = APPLIANCE_PRESETS.find(p => p.label === e.target.value);
                    if (preset) {
                      dispatch({
                        type: 'ADD_APPLIANCE',
                        payload: {
                          id: uuidv4(),
                          category: preset.category,
                          label: preset.label,
                          watts: preset.watts,
                          surge_watts: preset.surge_watts,
                          quantity: 1,
                          hours_per_day: 4
                        }
                      });
                      e.target.value = ""; // Reset dropdown
                    }
                  }}
                  value=""
                >
                  <option value="" disabled>Select Appliance...</option>
                  {APPLIANCE_PRESETS.map(p => (
                    <option key={p.label} value={p.label}>{p.label}</option>
                  ))}
                </select>
              </div>

              {/* Add Custom Load Card */}
              <div
                onClick={handleAddCustomLoad}
                className="group relative bg-surface border-2 border-dashed border-foreground p-5 rounded-lg flex flex-col items-center justify-center text-center cursor-pointer hover:bg-white transition-colors min-h-[220px]"
              >
                <div className="w-12 h-12 bg-white border-2 border-foreground rounded-full flex items-center justify-center mb-3 shadow-hard-sm group-hover:shadow-hard group-hover:-translate-y-1 transition-all">
                  <Plus className="text-2xl" />
                </div>
                <h3 className="text-lg font-bold uppercase font-display">Add Custom<br />Load</h3>
              </div>
            </div>

            <div className="mt-4 flex justify-center">
              {/* Placeholder for View All Categories if needed, for now hidden as per request to remove categories */}
              {/* <button className="text-sm font-bold uppercase underline decoration-2 decoration-primary underline-offset-4 hover:bg-primary/20 px-4 py-2 rounded">View All Categories</button> */}
            </div>

          </div>

          {/* Right Column: Results Dashboard */}
          <div className="lg:w-96 w-full flex-shrink-0">
            <ResultsDash result={state.result} appliancesCount={state.appliances.length} />
          </div>

        </main>
      </div>
    </>
  );
}

export default function Home() {
  return (
    <CalculatorProvider>
      <CalculatorApp />
    </CalculatorProvider>
  );
}
