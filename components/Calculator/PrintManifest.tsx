import type { CalculatorState } from "@/hooks/useCalculator";
import { Appliance } from "@/lib/validations/appliance";
import { useEffect, useState } from "react";

interface PrintManifestProps {
    state: CalculatorState;
}

export function PrintManifest({ state }: PrintManifestProps) {
    const { appliances, result } = state;
    const date = new Date().toLocaleDateString("en-NG", { year: 'numeric', month: 'long', day: 'numeric' });
    const [refId, setRefId] = useState("");

    useEffect(() => {
        const refDate = new Date().toISOString().slice(0, 10).replace(/-/g, "");
        setRefId(`IYI-${refDate}-${Math.random().toString(16).substr(2, 6).toUpperCase()}`);
    }, []);

    // Recalculate totals for display just in case
    const totalRunning = appliances.reduce((sum: number, app: Appliance) => sum + (app.watts * app.quantity), 0);
    const totalSurge = appliances.reduce((sum: number, app: Appliance) => sum + (app.surge_watts * app.quantity), 0); // Crude total surge sum for list

    return (
        <div className="hidden print:block bg-white text-black font-mono p-8 max-w-[210mm] mx-auto min-h-screen">
            {/* Header */}
            <div className="border-b-4 border-black pb-4 mb-8 flex justify-between items-end">
                <div>
                    <h1 className="text-4xl font-black uppercase tracking-tighter leading-none">Iyidobi<br />System Sizer</h1>
                    <span className="text-xs font-bold uppercase tracking-[0.2em] mt-2 block">Official Manifest // Engineering Grade</span>
                </div>
                <div className="text-right">
                    <div className="text-sm font-bold">DATE: {date}</div>
                    <div className="text-sm font-bold">REF: {refId}</div>
                </div>
            </div>

            {/* Client Info Placeholder */}
            <div className="grid grid-cols-2 gap-8 mb-8 border-b-2 border-black pb-8">
                <div>
                    <label className="text-xs font-black uppercase block mb-1">Client Name</label>
                    <div className="h-8 border-b-2 border-black border-dotted"></div>
                </div>
                <div>
                    <label className="text-xs font-black uppercase block mb-1">Project Location</label>
                    <div className="h-8 border-b-2 border-black border-dotted"></div>
                </div>
            </div>

            {/* Load Schedule */}
            <div className="mb-8">
                <h2 className="text-lg font-black uppercase border-b-2 border-black mb-2">1.0 Load Schedule</h2>
                <table className="w-full text-sm text-left border-collapse">
                    <thead>
                        <tr className="border-b-2 border-black">
                            <th className="py-2 uppercase font-black">Item Description</th>
                            <th className="py-2 uppercase font-black text-center">Qty</th>
                            <th className="py-2 uppercase font-black text-right">Rated (W)</th>
                            <th className="py-2 uppercase font-black text-right">Surge (W)</th>
                            <th className="py-2 uppercase font-black text-right">Hrs/Day</th>
                            <th className="py-2 uppercase font-black text-right">Total (Wh)</th>
                        </tr>
                    </thead>
                    <tbody>
                        {appliances.map((app, idx) => (
                            <tr key={idx} className="border-b border-black/20">
                                <td className="py-2 font-bold">{app.label}</td>
                                <td className="py-2 text-center">{app.quantity}</td>
                                <td className="py-2 text-right">{app.watts}</td>
                                <td className="py-2 text-right">{app.surge_watts}</td>
                                <td className="py-2 text-right">{app.hours_per_day}</td>
                                <td className="py-2 text-right font-bold">{(app.watts * app.quantity * app.hours_per_day).toLocaleString()}</td>
                            </tr>
                        ))}
                    </tbody>
                    <tfoot>
                        <tr className="border-t-2 border-black">
                            <td className="py-3 font-black uppercase">System Totals</td>
                            <td className="py-3 text-center font-black">{appliances.reduce((s: number, a: Appliance) => s + a.quantity, 0)}</td>
                            <td className="py-3 text-right font-black">{totalRunning.toLocaleString()} W</td>
                            <td className="py-3 text-right font-black">-</td>
                            <td className="py-3 text-right font-black">-</td>
                            <td className="py-3 text-right font-black">{result?.total_daily_wh.toLocaleString()} Wh</td>
                        </tr>
                    </tfoot>
                </table>
            </div>

            {/* System Specification */}
            <div className="mb-8">
                <h2 className="text-lg font-black uppercase border-b-2 border-black mb-4">2.0 System Specification</h2>

                {result ? (
                    <div className="grid grid-cols-2 gap-8">
                        {/* Inverter */}
                        <div className="border-2 border-black p-4">
                            <label className="text-xs font-black uppercase block border-b border-black mb-2">Recommended Inverter</label>
                            <div className="text-3xl font-black">{result.inverter.rating_kva} kVA</div>
                            <div className="text-sm font-bold mt-1">{result.inverter.voltage}V Hybrid Pure Sine Wave</div>
                            <div className="mt-2 text-xs border-t border-black pt-2 italic">
                                "{result.inverter.rationale.split('\n')[2]}"
                            </div>
                        </div>

                        {/* Battery */}
                        <div className="border-2 border-black p-4">
                            <label className="text-xs font-black uppercase block border-b border-black mb-2">Recommended Battery Bank</label>
                            <div className="text-3xl font-black">{result.battery.count} Units</div>
                            <div className="text-sm font-bold mt-1">200Ah / 12V Deep Cycle (Tubular)</div>
                            <div className="mt-2 text-xs border-t border-black pt-2 italic">
                                Capacity: {(result.battery.count * 200).toLocaleString()}Ah Total Bank @ 12V equiv.
                            </div>
                        </div>

                        {/* Solar */}
                        <div className="border-2 border-black p-4 col-span-2">
                            <label className="text-xs font-black uppercase block border-b border-black mb-2">Recommended Solar Array</label>
                            <div className="flex justify-between items-center">
                                <div>
                                    <div className="text-3xl font-black">{result.panels.count} Panels</div>
                                    <div className="text-sm font-bold mt-1">450W Monocrystalline PERC</div>
                                </div>
                                <div className="text-right">
                                    <div className="text-xl font-black">{(result.panels.count * 450 / 1000).toFixed(2)} kWp</div>
                                    <div className="text-xs">Total Peak Power</div>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="border-2 border-black border-dashed p-8 text-center italic">No system calculated yet.</div>
                )}
            </div>

            {/* Design Rationale */}
            {result && (
                <div className="mb-8 border-t-2 border-black pt-8">
                    <h2 className="text-lg font-black uppercase border-b-2 border-black mb-4">3.0 Design Rationale (Engineering Notes)</h2>
                    <div className="grid grid-cols-1 gap-6 text-xs font-mono">
                        <div>
                            <h4 className="font-bold uppercase mb-1">Inverter Sizing Logic</h4>
                            <p className="whitespace-pre-line text-gray-700">{result.inverter.rationale}</p>
                        </div>
                        <div>
                            <h4 className="font-bold uppercase mb-1">Battery Bank Sizing Logic</h4>
                            <p className="whitespace-pre-line text-gray-700">{result.battery.rationale}</p>
                        </div>
                        <div>
                            <h4 className="font-bold uppercase mb-1">Solar Array Sizing Logic</h4>
                            <p className="whitespace-pre-line text-gray-700">{result.panels.rationale}</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Footer */}
            <div className="mt-auto pt-8 border-t-4 border-black flex justify-between items-end">
                <div className="text-xs font-bold w-1/2">
                    <p className="mb-2">DISCLAIMER:</p>
                    <p>This document is an automated engineering estimate. Final system performance depends on site conditions, installation quality, and actual usage patterns. Values are +/- 15%.</p>
                </div>
                <div className="text-right">
                    <div className="h-12 w-32 border-b-2 border-black mb-1 ml-auto"></div>
                    <div className="text-xs font-black uppercase">Authorized Signature</div>
                </div>
            </div>
        </div>
    );
}
