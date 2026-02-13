import Link from "next/link";
import { Zap, Calculator, Check, Settings, FileText } from "lucide-react";
import { NeoButton } from "@/components/ui/NeoButton";

export default function Home() {
    return (
        <div className="min-h-screen bg-background font-display text-foreground flex flex-col">
            {/* Hazard Header Strip */}
            <div className="h-6 w-full bg-hazard-stripe border-b-2 border-foreground z-50"></div>

            {/* Navigation */}
            <nav className="w-full border-b-2 border-foreground bg-white py-4 px-6 md:px-12 flex justify-between items-center relative">
                <Link href="/" className="flex items-center gap-3 group">
                    <div className="bg-primary w-10 h-10 border-2 border-foreground shadow-hard flex items-center justify-center transform -rotate-12 group-hover:rotate-0 transition-transform">
                        <Zap className="text-foreground w-6 h-6 fill-current" />
                    </div>
                    <h1 className="text-2xl font-bold tracking-tight uppercase font-display">
                        Iyidobi <span className="bg-foreground text-primary px-1">Sizer</span>
                    </h1>
                </Link>
                <div className="hidden md:block font-bold bg-foreground text-primary px-3 py-1 rounded-sm text-sm tracking-widest uppercase">
                    Ver. 1.0 // Industrial Grade
                </div>
            </nav>

            {/* Main Content Wrapper */}
            <main className="flex-grow flex flex-col w-full py-12 md:py-20 relative">

                {/* Hero Section (Constrained) */}
                <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16 relative z-10">
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold uppercase leading-tight md:leading-[0.9] tracking-tight mb-8">
                        Calculate Your <br />
                        <span className="bg-primary px-4 py-1 border-2 border-foreground shadow-hard transform -skew-x-6 inline-block text-foreground">Solar Power</span> <br />
                        Needs With <br />
                        Raw Precision.
                    </h1>
                    <p className="text-xl md:text-2xl max-w-3xl mx-auto font-medium mb-12 border-l-4 border-primary pl-6 text-left md:text-center md:border-l-0 md:pl-0 text-foreground/80 font-body">
                        The Iyidobi Sizer is a heavy-duty engine built for Nigerian homeowners and SMEs to determine exact inverter, battery, and panel requirements.
                    </p>
                </div>

                {/* System Status Bar (Centered) */}
                <div className="w-full bg-foreground text-primary border-y-2 border-primary py-3 mb-20 overflow-hidden flex justify-center items-center px-4">
                    <div className="font-mono text-lg font-bold tracking-widest text-center whitespace-normal md:whitespace-nowrap">
                        // SYSTEM STATUS: ONLINE // GRID: INDEPENDENT // FREQUENCY: 50HZ // UPTIME: 99.9% // LATENCY: 0MS
                    </div>
                </div>

                {/* Features Steps (Constrained) */}
                <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-10 mb-20 relative z-10">
                    {/* Step 1 */}
                    <div className="relative bg-white border-2 border-foreground shadow-hard p-6 flex flex-col h-full group hover:-translate-y-2 transition-transform duration-200">
                        <div className="bg-foreground text-white w-full py-2 px-4 mb-6 font-mono font-bold text-lg flex justify-between items-center">
                            <span>STEP 01</span>
                            <FileText className="text-primary w-6 h-6" />
                        </div>
                        <div className="flex-grow">
                            <h3 className="text-3xl font-bold uppercase mb-4 leading-none underline decoration-primary decoration-4 underline-offset-4">Select Appliances</h3>
                            <p className="text-lg font-medium leading-snug text-foreground/70 font-body">
                                Choose from a comprehensive database of common household and industrial appliances.
                            </p>
                        </div>
                        <div className="mt-8 border-t-2 border-dashed border-foreground/30 pt-4 flex justify-between items-end">
                            <span className="text-xs font-mono uppercase text-foreground/50">Input Phase</span>
                            <div className="h-4 w-4 bg-primary border-2 border-foreground rounded-full"></div>
                        </div>
                    </div>

                    {/* Step 2 */}
                    <div className="relative bg-white border-2 border-foreground shadow-hard p-6 flex flex-col h-full group hover:-translate-y-2 transition-transform duration-200">
                        <div className="bg-primary text-foreground w-full py-2 px-4 mb-6 font-mono font-bold text-lg flex justify-between items-center border-b-2 border-foreground">
                            <span>STEP 02</span>
                            <Settings className="w-6 h-6" />
                        </div>
                        <div className="flex-grow">
                            <h3 className="text-3xl font-bold uppercase mb-4 leading-none underline decoration-foreground decoration-4 underline-offset-4">Edit Wattage</h3>
                            <p className="text-lg font-medium leading-snug text-foreground/70 font-body">
                                Fine-tune power ratings and usage hours to match your specific daily consumption reality.
                            </p>
                        </div>
                        <div className="mt-8 border-t-2 border-dashed border-foreground/30 pt-4 flex justify-between items-end">
                            <span className="text-xs font-mono uppercase text-foreground/50">Processing...</span>
                            <div className="flex gap-1">
                                <div className="h-4 w-1 bg-foreground animate-pulse"></div>
                                <div className="h-4 w-1 bg-foreground animate-pulse delay-75"></div>
                                <div className="h-4 w-1 bg-foreground animate-pulse delay-150"></div>
                            </div>
                        </div>
                    </div>

                    {/* Step 3 */}
                    <div className="relative bg-white border-2 border-foreground shadow-hard p-6 flex flex-col h-full group hover:-translate-y-2 transition-transform duration-200">
                        <div className="bg-foreground text-white w-full py-2 px-4 mb-6 font-mono font-bold text-lg flex justify-between items-center">
                            <span>STEP 03</span>
                            <Check className="text-primary w-6 h-6" />
                        </div>
                        <div className="flex-grow">
                            <h3 className="text-3xl font-bold uppercase mb-4 leading-none underline decoration-primary decoration-4 underline-offset-4">Get System Receipt</h3>
                            <p className="text-lg font-medium leading-snug text-foreground/70 font-body">
                                Receive a detailed breakdown of the exact inverter size, battery bank, and panels needed.
                            </p>
                        </div>
                        <div className="mt-8 border-t-2 border-dashed border-foreground/30 pt-4 flex justify-between items-end">
                            <span className="text-xs font-mono uppercase text-foreground/50">Output Ready</span>
                            <div className="border-2 border-foreground rounded-full p-0.5 bg-green-100">
                                <Check className="w-4 h-4 text-green-600" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* CTA Button (Constrained) */}
                <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center mb-20 relative z-10">
                    <Link href="/calculator">
                        <button className="group relative inline-flex items-center justify-center bg-primary border-2 border-foreground text-foreground font-bold text-2xl md:text-3xl px-12 py-6 shadow-hard-lg hover:shadow-hard hover:translate-x-[2px] hover:translate-y-[2px] cursor-pointer transition-all duration-150 uppercase tracking-wider">
                            <Calculator className="mr-4 w-8 h-8 md:w-10 md:h-10" />
                            Start Calculation
                            <div className="absolute inset-0 border-2 border-white opacity-0 group-hover:opacity-20 pointer-events-none"></div>
                        </button>
                    </Link>
                </div>

                {/* Technical Specs (Constrained) */}
                <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="w-full border-2 border-foreground bg-primary/10 p-8 md:p-12 mb-12 relative overflow-hidden">
                        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: "radial-gradient(#000 1px, transparent 1px)", backgroundSize: "20px 20px" }}></div>
                        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
                            <div>
                                <h4 className="text-2xl font-bold uppercase mb-2">Engineered for Nigeria</h4>
                                <p className="max-w-md font-medium font-body text-foreground/80">Optimized for local sun hours and battery degradation rates common in the region.</p>
                            </div>
                            <div className="flex gap-4">
                                <div className="bg-white border-2 border-foreground p-4 shadow-hard flex flex-col items-center min-w-[100px]">
                                    <span className="block text-3xl font-bold tabular-nums">24V</span>
                                    <span className="text-xs font-mono uppercase">Min System</span>
                                </div>
                                <div className="bg-white border-2 border-foreground p-4 shadow-hard flex flex-col items-center min-w-[100px]">
                                    <span className="block text-3xl font-bold tabular-nums">48V</span>
                                    <span className="text-xs font-mono uppercase">Std System</span>
                                </div>
                                <div className="bg-foreground text-primary border-2 border-primary p-4 shadow-hard flex flex-col items-center min-w-[100px]">
                                    <span className="block text-3xl font-bold tabular-nums">HV</span>
                                    <span className="text-xs font-mono uppercase">High Volt</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="w-full bg-foreground text-white py-8 border-t-4 border-primary relative mt-auto">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex flex-col items-start">
                        <div className="flex items-center gap-2 mb-2">
                            <Zap className="text-primary w-5 h-5 fill-current" />
                            <span className="font-bold text-xl uppercase tracking-widest">Iyidobi Systems</span>
                        </div>
                        <p className="text-xs text-gray-400 font-mono max-w-xs">
                            ENUGU, NG
                        </p>
                    </div>
                    <div className="flex gap-8 text-sm font-mono text-gray-300">
                        <span className="border-b border-transparent hover:border-primary cursor-pointer hover:text-primary transition-colors">DISCLAIMER</span>
                        <span className="border-b border-transparent hover:border-primary cursor-pointer hover:text-primary transition-colors">SAFETY PROTOCOLS</span>
                        <a href="https://www.iyidobi.com/contact" target="_blank" rel="noopener noreferrer" className="border-b border-transparent hover:border-primary cursor-pointer hover:text-primary transition-colors">CONTACT ENGINEER</a>
                    </div>
                    <div className="text-xs text-gray-500 font-mono">
                        © 2026 IYIDOBI. ALL RIGHTS RESERVED.
                    </div>
                </div>
                {/* Corner Detail */}
                <div className="absolute bottom-0 right-0 w-8 h-8 bg-primary" style={{ clipPath: "polygon(100% 0, 0% 100%, 100% 100%)" }}></div>
            </footer>
        </div>
    );
}
