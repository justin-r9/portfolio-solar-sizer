import { Vendor } from "@/lib/vendors";
import { SystemResult } from "@/lib/calculations";
import { MessageSquare, Star, MapPin, ShoppingCart } from "lucide-react";
import { useState } from "react";

interface VendorCardProps {
    vendor: Vendor;
    result: SystemResult | null;
    userState: string;
    onChat: () => void;
}

export function VendorCard({ vendor, result, userState, onChat }: VendorCardProps) {
    const [showReviews, setShowReviews] = useState(false);

    // Dynamic pricing calculation based on SystemResult constraints
    const reqKva = result?.inverter.rating_kva || 5;
    const reqBatteryCount = result?.battery.count || 4;
    const reqPanelCount = result?.panels.count || 6;

    // Distance logic (Mock)
    const isSameState = vendor.locationState === userState;
    const distanceKm = isSameState ? 0 : ((vendor.name.length * 17) % 400) + 100;
    
    // Cost Calculations
    const equipmentCost = (vendor.pricePerKvaInverter * reqKva) + 
                          (vendor.pricePerBattery * reqBatteryCount) + 
                          (vendor.pricePerPanel * reqPanelCount);
                          
    const transportCost = vendor.baseTransportFee + (distanceKm * vendor.transportMultiplierPerKm);
    const installCost = vendor.baseInstallFee;
    
    const totalCost = equipmentCost + transportCost + installCost;

    return (
        <div className="bg-white border-2 border-foreground shadow-hard rounded-lg overflow-hidden flex flex-col group hover:-translate-y-1 transition-transform duration-200">
            {/* Header */}
            <div className="p-4 border-b-2 border-foreground bg-surface flex justify-between items-start">
                <div>
                    <h3 className="text-xl font-bold uppercase font-display leading-tight mb-1">{vendor.name}</h3>
                    <div className="flex items-center gap-2 text-sm font-bold text-foreground/70">
                        <MapPin className="w-4 h-4" />
                        {vendor.locationState} {isSameState ? "(Local)" : `(~${distanceKm}km away)`}
                    </div>
                </div>
                <div className="bg-white border-2 border-foreground px-2 py-1 flex items-center gap-1 shadow-hard-sm">
                    <Star className="w-4 h-4 text-primary fill-current" />
                    <span className="font-black font-display">{vendor.rating.toFixed(1)}</span>
                </div>
            </div>

            {/* Quote Breakdown */}
            <div className="p-4 flex-grow flex flex-col gap-3">
                <div className="flex justify-between items-center text-sm">
                    <span className="text-foreground/70 font-bold uppercase">Equipment:</span>
                    <span className="font-mono">₦{equipmentCost.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                    <span className="text-foreground/70 font-bold uppercase">Installation:</span>
                    <span className="font-mono">₦{installCost.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center text-sm relative group/tt">
                    <span className="text-foreground/70 font-bold uppercase cursor-help border-b border-dashed border-foreground/50">Transport (Est):</span>
                    <span className="font-mono">₦{transportCost.toLocaleString()}</span>
                    
                    {/* Tooltip */}
                    <div className="absolute bottom-full left-0 mb-2 w-48 bg-foreground text-white text-[10px] p-2 rounded shadow-lg opacity-0 group-hover/tt:opacity-100 pointer-events-none transition-opacity z-10">
                        Base: ₦{vendor.baseTransportFee.toLocaleString()}<br/>
                        Multiplier: ₦{vendor.transportMultiplierPerKm}/km
                    </div>
                </div>
                
                <div className="h-0.5 w-full bg-foreground/20 my-1"></div>
                
                <div className="flex justify-between items-end">
                    <span className="text-xs font-bold uppercase text-foreground/50 tracking-widest">Total Quote</span>
                    <span className="text-2xl font-black font-display text-primary drop-shadow-[1px_1px_0_#1a1a1a]">
                        ₦{totalCost.toLocaleString()}
                    </span>
                </div>
            </div>

            {/* Actions */}
            <div className="tour-step-chat grid grid-cols-2 border-t-2 border-foreground bg-surface">
                <button 
                    onClick={() => setShowReviews(!showReviews)}
                    className="py-3 border-r-2 border-foreground font-bold text-xs uppercase hover:bg-white transition-colors flex items-center justify-center gap-1 cursor-pointer"
                >
                    {showReviews ? "Hide Reviews" : `Reviews (${vendor.reviews.length})`}
                </button>
                <button 
                    onClick={onChat}
                    className="py-3 font-bold text-xs uppercase hover:bg-white transition-colors flex items-center justify-center gap-1 cursor-pointer"
                >
                    <MessageSquare className="w-4 h-4" /> Chat
                </button>
            </div>
            
            <button 
                onClick={() => alert('Prototype: Proceeding to checkout flow...')}
                className="w-full bg-primary text-foreground py-4 font-bold uppercase tracking-wider hover:bg-yellow-400 transition-colors border-t-2 border-foreground flex items-center justify-center gap-2 group cursor-pointer"
            >
                <ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform" /> Proceed to Checkout
            </button>

            {/* Reviews Drawer */}
            {showReviews && (
                <div className="border-t-2 border-foreground bg-neutral-100 p-4 animate-in slide-in-from-top-2 duration-200">
                    <div className="space-y-4">
                        {vendor.reviews.map(r => (
                            <div key={r.id} className="bg-white border-2 border-foreground/20 p-3 rounded text-sm">
                                <div className="flex justify-between items-center mb-1">
                                    <span className="font-bold">{r.author}</span>
                                    <div className="flex items-center gap-1 text-[10px] font-bold bg-primary/20 px-1 rounded">
                                        <Star className="w-3 h-3 text-primary fill-current" /> {r.rating}
                                    </div>
                                </div>
                                <p className="text-foreground/80 italic text-xs">&quot;{r.text}&quot;</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
