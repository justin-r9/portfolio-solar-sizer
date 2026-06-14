import { SystemResult } from "@/lib/calculations";
import { ArrowRight, Printer, Info, X, Bookmark } from "lucide-react";
import { useState } from "react";
import { Appliance } from "@/lib/validations/appliance";

interface ResultsDashProps {
    result: SystemResult | null;
    appliancesCount: number;
    appliances: Appliance[];
}

export function ResultsDash({ result, appliancesCount, appliances }: ResultsDashProps) {
    const [showLogic, setShowLogic] = useState(false);

    // Default values if no result
    const totalLoad = result?.total_running_watts || 0;
    const dailyEnergy = (result?.total_daily_wh || 0) / 1000;
    const inverterSize = result?.inverter.rating_kva.toFixed(1) || "0.0";
    const batterySpec = result ? `${result.inverter.voltage}V / ${result.battery.rating_ah}Ah` : "48V / 200Ah";
    const solarSpec = result ? `${result.panels.count} x ${result.panels.rating_w}W` : "0 x 450W";
    const phase = "Pure Sine";

    // Calculate Parallel Strings for Battery display
    // Total Capacity Ah vs Rating Ah
    // Total Capacity Ah vs Rating Ah
    // Wait, total_capacity_ah in calculation was total batteries * 200.
    // So "50Ah" would be wrong.
    // Let's use count.
    const batteryCount = result?.battery.count || 0;

    const handlePrint = () => {
        window.print();
    };

    const handleSave = () => {
        if (!result || appliances.length === 0) return;
        try {
            const savedStr = localStorage.getItem('gorosei_saved_quotes');
            const quotes = savedStr ? JSON.parse(savedStr) : [];
            const newQuote = {
                id: Date.now().toString(),
                name: `${inverterSize}kVA System (${appliancesCount} Items)`,
                date: new Date().toLocaleDateString(),
                result,
                appliances
            };
            quotes.push(newQuote);
            localStorage.setItem('gorosei_saved_quotes', JSON.stringify(quotes));
            alert('Quote saved successfully! You can view it from the Saved Quotes menu.');
        } catch (e) {
            console.error('Failed to save quote', e);
        }
    };

    return (
        <div className="sticky top-24 tour-step-results">
            <div className="bg-white border-2 border-foreground shadow-hard-lg rounded-lg overflow-hidden flex flex-col">

                {/* Header */}
                <div className="bg-foreground text-white p-4 flex justify-between items-center">
                    <h2 className="font-bold text-lg tracking-wider font-display">RESULTS_DASH</h2>
                    <div className="flex gap-1">
                        <div className="w-2 h-2 rounded-full bg-red-500"></div>
                        <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                    </div>
                </div>

                {/* Dashboard Body */}
                <div className="relative p-6 bg-surface flex-grow" style={{ backgroundImage: "radial-gradient(#000 0.5px, transparent 0.5px)", backgroundSize: "10px 10px", opacity: 0.9 }}>

                    {/* Total Load */}
                    <div className="bg-white border-2 border-foreground p-4 mb-4 shadow-hard-sm relative z-10">
                        <label className="text-xs font-bold uppercase text-gray-500 block mb-1">Total Instant Load</label>
                        <div className="flex items-end justify-between">
                            <span className="text-3xl font-black tabular-nums font-display">{totalLoad.toLocaleString()}</span>
                            <span className="text-lg font-bold">Watts</span>
                        </div>
                    </div>

                    {/* Daily Energy */}
                    <div className="bg-white border-2 border-foreground p-4 mb-4 shadow-hard-sm relative z-10">
                        <label className="text-xs font-bold uppercase text-gray-500 block mb-1">Daily Energy</label>
                        <div className="flex items-end justify-between">
                            <span className="text-3xl font-black tabular-nums font-display">{dailyEnergy.toFixed(1)}</span>
                            <span className="text-lg font-bold">kWh</span>
                        </div>
                    </div>

                    <div className="h-0.5 bg-foreground w-full my-6 opacity-20"></div>

                    {/* System Specs */}
                    <div className="space-y-4 relative z-10">

                        {/* Inverter */}
                        <div className="flex justify-between items-center">
                            <span className="font-bold text-sm uppercase">Recommended Inverter</span>
                            <span className="font-mono text-xs bg-foreground text-white px-1">{phase}</span>
                        </div>
                        <div className="bg-primary border-2 border-foreground p-5 text-center shadow-hard relative overflow-hidden group transition-all">
                            <div className="absolute inset-0 bg-hazard-stripe opacity-0 group-hover:opacity-10 transition-opacity"></div>
                            <span className="block text-xs font-bold uppercase mb-1">System Rating</span>
                            <div className="text-5xl font-black tracking-tight tabular-nums font-display">{inverterSize}</div>
                            <span className="text-xl font-bold">kVA</span>
                        </div>

                        {/* Battery */}
                        <div className="bg-white border-2 border-foreground p-3 text-sm font-medium flex justify-between items-center shadow-hard-sm">
                            <span>Recommended Battery</span>
                            <div className="text-right">
                                <span className="font-bold block">{batterySpec}</span>
                                <span className="text-[10px] text-gray-500 font-mono">QTY: {batteryCount} Units</span>
                            </div>
                        </div>

                        {/* Solar */}
                        <div className="bg-white border-2 border-foreground p-3 text-sm font-medium flex justify-between items-center shadow-hard-sm">
                            <span>Solar Array</span>
                            <div className="text-right">
                                <span className="font-bold block">{solarSpec}</span>
                            </div>
                        </div>
                    </div>

                    {/* Human-Readable Explanations */}
                    {result && totalLoad > 0 && (
                        <div className="mt-8 space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
                            <div className="bg-primary/10 border-l-4 border-primary p-3 text-sm text-foreground/80 font-medium leading-relaxed">
                                🔋 This battery setup holds enough usable energy to power your <strong>entire listed load</strong> continuously for about <strong>{((result.battery.count / (result.inverter.voltage / 12)) * 200 * result.inverter.voltage * 0.5 / totalLoad).toFixed(1)} hours</strong> straight without any sunlight.
                            </div>
                            <div className="bg-surface border-l-4 border-foreground p-3 text-sm text-foreground/80 font-medium leading-relaxed">
                                ⚡ Your inverter is safely sized at <strong>{inverterSize}kVA</strong> to comfortably handle the sudden power surge when your heaviest appliances turn on.
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer Controls */}
                <div className="p-4 bg-white border-t-2 border-foreground flex flex-col gap-3">
                    <button
                        onClick={() => window.location.href = '/marketplace'}
                        className="w-full bg-primary border-2 border-foreground text-foreground py-4 font-bold uppercase tracking-wider hover:bg-yellow-400 transition-colors shadow-hard active:translate-y-[2px] active:translate-x-[2px] active:shadow-none flex items-center justify-center gap-2 group cursor-pointer text-lg"
                    >
                        Get Quotes Near Me <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>

                    <div className="grid grid-cols-2 gap-3">
                        <button
                            onClick={() => setShowLogic(!showLogic)}
                            className="w-full bg-surface border-2 border-foreground text-foreground py-3 font-bold uppercase tracking-wider hover:bg-white transition-colors shadow-hard-sm active:translate-y-[2px] active:translate-x-[2px] active:shadow-none flex items-center justify-center gap-1 sm:gap-2 group cursor-pointer text-xs sm:text-sm whitespace-nowrap"
                        >
                            <Info className="w-4 h-4 shrink-0" />
                            {showLogic ? "Hide Logic" : "Show Logic"}
                        </button>

                        <button
                            onClick={handlePrint}
                            className="w-full py-3 bg-foreground text-white font-bold uppercase tracking-wider hover:bg-gray-800 transition-colors shadow-hard-sm active:translate-y-[2px] active:translate-x-[2px] active:shadow-none flex items-center justify-center gap-1 sm:gap-2 group cursor-pointer text-xs sm:text-sm whitespace-nowrap"
                        >
                            <Printer className="w-4 h-4 shrink-0" /> Print
                        </button>
                        <button
                            onClick={handleSave}
                            className="col-span-2 w-full py-3 bg-white text-foreground border-2 border-foreground font-bold uppercase tracking-wider hover:bg-surface transition-colors shadow-hard-sm active:translate-y-[2px] active:translate-x-[2px] active:shadow-none flex items-center justify-center gap-2 group cursor-pointer text-sm"
                        >
                            <Bookmark className="w-4 h-4" /> Save Quote
                        </button>
                    </div>
                </div>

                {/* Logic Panel overlay */}
                {showLogic && result && (
                    <div className="bg-neutral-100 p-4 border-t-2 border-foreground text-xs font-mono text-gray-700 space-y-3 animate-in fade-in slide-in-from-top-4 duration-300">
                        <div className="flex justify-between items-center mb-2">
                            <strong className="uppercase underline">Engineering Rationale</strong>
                            <button onClick={() => setShowLogic(false)}><X className="w-4 h-4" /></button>
                        </div>

                        <div>
                            <strong className="block text-foreground">Inverter Selection</strong>
                            <p className="whitespace-pre-wrap">{result.inverter.rationale}</p>
                        </div>

                        <div>
                            <strong className="block text-foreground">Battery Bank</strong>
                            <p className="whitespace-pre-wrap">{result.battery.rationale}</p>
                        </div>

                        <div>
                            <strong className="block text-foreground">Solar Array</strong>
                            <p className="whitespace-pre-wrap">{result.panels.rationale}</p>
                        </div>
                    </div>
                )}

            </div>
            <p className="text-xs text-gray-500 mt-4 text-center">
                *Estimates based on typical Nigerian appliances. Actual load may vary by ±15%.
            </p>
        </div>
    );
}
