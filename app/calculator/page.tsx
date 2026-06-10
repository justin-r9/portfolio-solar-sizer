"use client";

import { StickyHeader } from "@/components/Layout/StickyHeader";
import { CalculatorProvider, useCalculator } from "@/hooks/useCalculator";
import { ApplianceCard } from "@/components/Calculator/ApplianceCard";
import { ResultsDash } from "@/components/Calculator/ResultsDash";
import { PrintManifest } from "@/components/Calculator/PrintManifest";
import { ApplianceSelectorModal } from "@/components/Calculator/ApplianceSelectorModal";
import { OnboardingTour } from "@/components/Calculator/OnboardingTour";
import { Plus } from "lucide-react";
import { v4 as uuidv4 } from "uuid";
import { useEffect, useState } from "react";
import { Appliance } from "@/lib/validations/appliance";

function CalculatorApp() {
  const { state, dispatch } = useCalculator();
  const [modalOpen, setModalOpen] = useState(false);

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
      <OnboardingTour />
      <ApplianceSelectorModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        onAdd={(appliances) => {
          appliances.forEach(app => dispatch({ type: 'ADD_APPLIANCE', payload: app }));
        }} 
        onReplace={(appliances) => {
          dispatch({ type: 'SET_APPLIANCES', payload: appliances });
        }}
      />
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

              {/* Add Appliance Trigger Card */}
              <div
                onClick={() => setModalOpen(true)}
                className="tour-step-add group relative bg-surface border-2 border-dashed border-foreground p-5 rounded-lg flex flex-col items-center justify-center text-center cursor-pointer hover:bg-white hover:border-solid transition-all min-h-[220px]"
              >
                <div className="w-16 h-16 bg-primary border-2 border-foreground rounded-full flex items-center justify-center mb-4 shadow-hard group-hover:-translate-y-2 group-hover:shadow-hard-lg transition-all">
                  <Plus className="text-3xl text-foreground" />
                </div>
                <h3 className="text-xl font-bold uppercase font-display mb-2">Add Appliances</h3>
                <p className="text-sm font-medium text-foreground/70">Pick a bundle or add individual items.</p>
              </div>
            </div>

            <div className="mt-4 flex justify-end">
              <button 
                onClick={() => dispatch({ type: 'SET_APPLIANCES', payload: [] })} 
                className="tour-step-clear text-xs font-bold uppercase underline decoration-2 decoration-red-500 text-red-600 underline-offset-4 hover:bg-red-50 px-4 py-2 rounded transition-colors cursor-pointer"
              >
                Clear All Appliances
              </button>
            </div>

          </div>

          {/* Right Column: Results Dashboard */}
          <div className="lg:w-96 w-full flex-shrink-0">
            <ResultsDash result={state.result} appliancesCount={state.appliances.length} appliances={state.appliances} />
          </div>

        </main>
      </div>
    </>
  );
}

export default function Home() {
  return <CalculatorApp />;
}
