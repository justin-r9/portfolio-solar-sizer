"use client";
import { useState } from "react";
import { StickyHeader } from "@/components/Layout/StickyHeader";
import { useCalculator } from "@/hooks/useCalculator";
import { STATES, MOCK_VENDORS, Vendor } from "@/lib/vendors";
import { VendorCard } from "@/components/Marketplace/VendorCard";
import { VendorChatModal } from "@/components/Marketplace/VendorChatModal";
import { MarketplaceTour } from "@/components/Marketplace/MarketplaceTour";
import Link from "next/link";
import { ArrowLeft, MapPin } from "lucide-react";

export default function MarketplacePage() {
    const { state } = useCalculator();
    const result = state.result;
    
    const [selectedState, setSelectedState] = useState<string>("Lagos");
    const [activeVendor, setActiveVendor] = useState<Vendor | null>(null);

    // Prevent FOUC while loading from localStorage
    if (!state.isLoaded) {
        return (
            <div className="min-h-screen bg-background flex flex-col font-body">
                <StickyHeader />
                <main className="flex-grow flex items-center justify-center p-4">
                    <div className="animate-pulse flex items-center gap-3 font-bold uppercase tracking-widest text-primary font-display text-xl">
                        <div className="w-6 h-6 border-4 border-current rounded-full border-t-transparent animate-spin"></div> Loading Engine...
                    </div>
                </main>
            </div>
        );
    }

    // If no calculation result, prompt them to size first.
    if (!result) {
        return (
            <div className="min-h-screen bg-background flex flex-col font-body">
                <StickyHeader />
                <main className="flex-grow flex items-center justify-center p-4">
                    <div className="text-center max-w-md bg-white border-2 border-foreground p-8 shadow-hard">
                        <h2 className="text-2xl font-bold uppercase font-display mb-4">No System Sized</h2>
                        <p className="text-foreground/70 mb-6">You need to configure your appliances before getting custom vendor quotes.</p>
                        <Link href="/calculator" className="bg-primary px-6 py-3 font-bold uppercase border-2 border-foreground shadow-hard hover:-translate-y-1 transition-transform inline-block">
                            Go to Calculator
                        </Link>
                    </div>
                </main>
            </div>
        );
    }

    // Sort vendors algorithm: (Rating * 0.6) + (Sales * 0.3) - (Proximity Penalty)
    const sortedVendors = [...MOCK_VENDORS].sort((a, b) => {
        const scoreA = (a.rating * 60) + (Math.min(a.salesCount, 1000) * 0.03) - (a.locationState === selectedState ? 0 : 20);
        const scoreB = (b.rating * 60) + (Math.min(b.salesCount, 1000) * 0.03) - (b.locationState === selectedState ? 0 : 20);
        return scoreB - scoreA; // Descending
    });

    return (
        <div className="min-h-screen bg-background flex flex-col font-body">
            <StickyHeader />
            <MarketplaceTour />
            
            <VendorChatModal 
                isOpen={!!activeVendor} 
                vendor={activeVendor} 
                result={result}
                onClose={() => setActiveVendor(null)} 
            />

            <main className="flex-grow w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-8">
                
                {/* Warning Box */}
                <div className="bg-red-500 border-4 border-foreground p-4 shadow-hard flex items-start gap-4">
                    <div className="bg-white border-2 border-foreground p-1 shrink-0">
                        <span className="text-red-500 font-black text-2xl px-2">!</span>
                    </div>
                    <div>
                        <h2 className="text-white font-black uppercase font-display tracking-widest mb-1 text-xl">Test Mode Active</h2>
                        <p className="text-white font-bold text-sm">
                            The prices shown below are NOT reflective of true world prices. They are placeholders for this Minimum Viable Product demonstration.
                        </p>
                    </div>
                </div>

                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <Link href="/calculator" className="inline-flex items-center gap-1 text-sm font-bold uppercase hover:text-primary transition-colors mb-4 border-b-2 border-transparent hover:border-primary">
                            <ArrowLeft className="w-4 h-4" /> Back to Calculator
                        </Link>
                        <h1 className="text-4xl font-black uppercase font-display tracking-tight leading-none mb-2">Verified Solar Vendors</h1>
                        <p className="text-foreground/70 font-medium max-w-2xl">
                            We&apos;ve matched your <span className="font-bold text-foreground bg-primary/20 px-1">{result.inverter.rating_kva}kVA system</span> with the best distributors. Prices shown include your exact equipment needs, base installation, and estimated transport.
                        </p>
                    </div>

                    <div className="tour-step-location bg-white border-2 border-foreground p-3 shadow-hard-sm flex items-center gap-3 w-fit self-start md:self-auto">
                        <MapPin className="w-5 h-5 text-primary" />
                        <div className="flex flex-col">
                            <label className="text-[10px] font-bold uppercase text-foreground/50">Delivery Location</label>
                            <select 
                                value={selectedState}
                                onChange={(e) => setSelectedState(e.target.value)}
                                className="bg-transparent font-bold uppercase text-sm border-none outline-none cursor-pointer focus:ring-0 p-0"
                            >
                                {STATES.map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                        </div>
                    </div>
                </div>

                <div className="bg-hazard-stripe h-2 w-full border-y-2 border-foreground"></div>

                <div className="bg-primary/10 border-l-4 border-primary p-4 text-sm font-medium">
                    <span className="font-bold uppercase tracking-wider block mb-1">Disclaimer</span>
                    Transport fees listed are estimations based on your state. Out-of-state deliveries incur a distance multiplier. The vendor will confirm the exact delivery price during your chat.
                </div>

                {/* Vendors Grid */}
                <div className="tour-step-vendor grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {sortedVendors.map(vendor => (
                        <VendorCard 
                            key={vendor.id} 
                            vendor={vendor} 
                            result={result} 
                            userState={selectedState}
                            onChat={() => setActiveVendor(vendor)}
                        />
                    ))}
                </div>

            </main>
        </div>
    );
}
