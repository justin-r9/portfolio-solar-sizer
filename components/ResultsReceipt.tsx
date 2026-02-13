import { SystemResult } from "@/lib/calculations";
import { NeoCard } from "./ui/NeoCard";
import { Zap, Battery, Sun, Download, Share2 } from "lucide-react";
import { NeoButton } from "./ui/NeoButton";

interface ResultsReceiptProps {
    result: SystemResult | null;
    saved: boolean;
}

export function ResultsReceipt({ result, saved }: ResultsReceiptProps) {
    if (!result) return (
        <NeoCard className="h-full flex items-center justify-center p-12 text-center opacity-50 bg-[url('https://www.transparenttextures.com/patterns/circuit-board.png')]">
            <div>
                <div className="text-4xl font-bold mb-2">WAITING...</div>
                <p className="font-mono">Add appliances to Calculate load.</p>
            </div>
        </NeoCard>
    );

    return (
        <div className="relative">
            {/* Floating Tag */}
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-foreground text-primary px-6 py-1 z-10 font-mono text-xs tracking-widest font-bold uppercase border-2 border-white">
                Official Result
            </div>

            <NeoCard className="flex flex-col gap-0 p-0 overflow-hidden shadow-hard-lg">
                {/* Header */}
                <div className="p-6 md:p-8 border-b-2 border-dashed border-foreground bg-white">
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <h2 className="text-3xl font-bold uppercase tracking-tighter">Summary</h2>
                            <p className="font-mono text-xs text-foreground/60 mt-1">ID: #SYS-{Math.floor(Math.random() * 10000)}</p>
                        </div>
                    </div>

                    <div className="bg-primary/10 border-2 border-foreground p-4 mb-2">
                        <p className="text-xs font-bold uppercase tracking-widest text-foreground/70 mb-1">Total Continuous Load</p>
                        <div className="flex items-baseline gap-2">
                            <span className="text-5xl font-black text-foreground tabular-nums tracking-tighter">
                                {result.total_running_watts.toLocaleString()}
                            </span>
                            <span className="text-xl font-bold text-foreground">WATTS</span>
                        </div>
                    </div>

                    <div className="flex justify-between text-xs font-bold text-foreground/70 mt-2 px-1 gap-4">
                        <span>Surge: <strong className="text-foreground tabular-nums">{result.max_surge_watts.toLocaleString()}W</strong></span>
                        <span>Energy: <strong className="text-foreground tabular-nums">{(result.total_daily_wh / 1000).toFixed(1)} kWh</strong></span>
                    </div>
                </div>

                {/* Warning Strip */}
                <div className="bg-hazard-stripe py-3 border-b-2 border-foreground flex items-center justify-center gap-2">
                    <span className="bg-white border-2 border-foreground px-2 py-0.5 text-xs font-bold uppercase">
                        Config Alert: Check Voltage
                    </span>
                </div>

                {/* Recommendations */}
                <div className="p-6 md:p-8 bg-background grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Inverter */}
                    <div className="bg-white border-2 border-foreground p-4 shadow-hard-sm hover:translate-y-[-2px] hover:shadow-hard transition-all">
                        <div className="flex items-center gap-2 mb-2 text-foreground/60">
                            <Zap className="w-4 h-4" />
                            <span className="text-xs font-bold uppercase">Inverter</span>
                        </div>
                        <div className="flex items-end justify-between border-b-2 border-foreground/10 pb-2 mb-2">
                            <span className="text-4xl font-black tabular-nums">{result.inverter.rating_kva}</span>
                            <span className="text-lg font-bold text-foreground/40">kVA</span>
                        </div>
                        <p className="text-xs font-mono leading-tight">{result.inverter.voltage}V System</p>
                    </div>

                    {/* Battery */}
                    <div className="bg-white border-2 border-foreground p-4 shadow-hard-sm hover:translate-y-[-2px] hover:shadow-hard transition-all">
                        <div className="flex items-center gap-2 mb-2 text-foreground/60">
                            <Battery className="w-4 h-4" />
                            <span className="text-xs font-bold uppercase">Batteries</span>
                        </div>
                        <div className="flex items-end justify-between border-b-2 border-foreground/10 pb-2 mb-2">
                            <span className="text-4xl font-black tabular-nums">{result.battery.count}</span>
                            <span className="text-lg font-bold text-foreground/40">QTY</span>
                        </div>
                        <p className="text-xs font-mono leading-tight">200Ah / 12V</p>
                    </div>

                    {/* Panels */}
                    <div className="md:col-span-2 bg-foreground text-background p-4 border-2 border-foreground flex justify-between items-center hover:bg-black/90 transition-colors cursor-pointer">
                        <div>
                            <p className="text-xs font-bold text-primary uppercase mb-1">Solar Array</p>
                            <p className="text-2xl font-bold tabular-nums flex items-center gap-2">
                                <Sun className="w-6 h-6 text-primary" />
                                {result.panels.count} x 450W Panels
                            </p>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="p-6 md:p-8 bg-white border-t-2 border-dashed border-foreground flex flex-col gap-3">
                    <div className="flex gap-3">
                        <NeoButton variant="secondary" className="flex-1">
                            <Download className="w-4 h-4 mr-2" /> PDF
                        </NeoButton>
                        <NeoButton variant="secondary" className="flex-1">
                            <Share2 className="w-4 h-4 mr-2" /> Share
                        </NeoButton>
                    </div>
                    <div className="mt-2 text-center">
                        <p className="text-[10px] text-foreground/40 font-mono">Generated by Iyidobi Sizer v1.0</p>
                    </div>
                </div>

                {/* Jagged Edge (SVG) */}
                <div className="absolute bottom-[-10px] left-0 w-full h-4 overflow-hidden leading-none rotate-180 z-20">
                </div>

            </NeoCard>
        </div>
    );
}
