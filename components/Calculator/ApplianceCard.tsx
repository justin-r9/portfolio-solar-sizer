"use client";
import { useState } from "react";
import { Appliance } from "@/lib/validations/appliance";
import { Minus, Plus, Fan, Tv, Laptop, Lightbulb, Zap, Smartphone, Refrigerator, WashingMachine, AirVent, Speaker } from "lucide-react";
import { cn } from "@/lib/utils";


interface ApplianceCardProps {
    appliance: Appliance;
    onUpdate: (appliance: Appliance) => void;
    onRemove: (id: string) => void;
}

const getIcon = (label: string) => {
    const l = label.toLowerCase();
    if (l.includes("fan")) return <Fan className="w-8 h-8 md:text-3xl" />;
    if (l.includes("tv") || l.includes("television")) return <Tv className="w-8 h-8 md:text-3xl" />;
    if (l.includes("laptop") || l.includes("computer")) return <Laptop className="w-8 h-8 md:text-3xl" />;
    if (l.includes("light") || l.includes("bulb") || l.includes("led")) return <Lightbulb className="w-8 h-8 md:text-3xl" />;
    if (l.includes("fridge") || l.includes("freezer") || l.includes("refrigerator")) return <Refrigerator className="w-8 h-8 md:text-3xl" />;
    if (l.includes("phone") || l.includes("mobile")) return <Smartphone className="w-8 h-8 md:text-3xl" />;
    if (l.includes("washing")) return <WashingMachine className="w-8 h-8 md:text-3xl" />;
    if (l.includes("ac") || l.includes("air cond")) return <AirVent className="w-8 h-8 md:text-3xl" />;
    if (l.includes("sound") || l.includes("speaker")) return <Speaker className="w-8 h-8 md:text-3xl" />;
    return <Zap className="w-8 h-8 md:text-3xl" />;
};

const getIconBg = (label: string) => {
    const l = label.toLowerCase();
    if (l.includes("fan")) return "bg-primary/20";
    if (l.includes("fridge")) return "bg-blue-100";
    if (l.includes("tv") || l.includes("television")) return "bg-purple-100";
    if (l.includes("laptop")) return "bg-green-100";
    if (l.includes("light")) return "bg-yellow-100";
    return "bg-neutral-surface";
};

export function ApplianceCard({ appliance, onUpdate, onRemove }: ApplianceCardProps) {
    const [showAdvanced, setShowAdvanced] = useState(false);

    const handleQtyChange = (delta: number) => {
        const newQty = Math.max(0, appliance.quantity + delta);
        if (newQty === 0) {
            onRemove(appliance.id);
            return;
        }
        onUpdate({ ...appliance, quantity: newQty });
    };

    const handleHoursChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let val = parseFloat(e.target.value);
        if (isNaN(val)) val = 0;
        const newHours = Math.min(24, Math.max(0, val));
        onUpdate({ ...appliance, hours_per_day: newHours });
    };

    const handleWattageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let val = parseFloat(e.target.value);
        if (isNaN(val)) val = 0;
        onUpdate({ ...appliance, watts: val });
    };

    const handleSurgeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let val = parseFloat(e.target.value);
        if (isNaN(val)) val = 0;
        onUpdate({ ...appliance, surge_watts: val });
    };

    const handleLabelChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onUpdate({ ...appliance, label: e.target.value });
    };



    return (
        <div className="group relative bg-white border-2 border-foreground p-5 shadow-hard rounded-lg hover:-translate-y-1 transition-transform duration-200 flex flex-col">
            {/* Header: Icon */}
            <div className="flex justify-between items-start mb-4">
                <div className={cn("p-2 rounded border-2 border-foreground", getIconBg(appliance.label))}>
                    {getIcon(appliance.label)}
                </div>
                {/* Delete Button */}
                <button
                    onClick={() => onRemove(appliance.id)}
                    className="tour-step-remove text-foreground/50 hover:text-red-600 hover:bg-red-50 p-1 rounded transition-colors cursor-pointer"
                    title="Remove Load"
                >
                    <div className="border-2 border-current rounded-full w-6 h-6 flex items-center justify-center font-bold">
                        <Minus className="w-4 h-4" />
                    </div>
                </button>
            </div>

            {/* Title (Editable in advanced mode) */}
            <div className="mb-4">
                {showAdvanced ? (
                    <input
                        type="text"
                        value={appliance.label}
                        onChange={handleLabelChange}
                        className="text-xl font-bold uppercase font-display w-full bg-transparent border-b-2 border-transparent focus:border-foreground focus:outline-none placeholder-gray-400"
                        placeholder="APPLIANCE NAME"
                    />
                ) : (
                    <h3 className="text-xl font-bold uppercase font-display w-full text-foreground truncate" title={appliance.label}>
                        {appliance.label}
                    </h3>
                )}
            </div>

            {/* Wattage Inputs Row (Hidden by default) */}
            {showAdvanced && (
                <div className="grid grid-cols-2 gap-3 mb-4 animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="bg-foreground text-white p-2 rounded-sm flex flex-col items-center">
                        <label className="text-[10px] uppercase font-bold text-white/70">Run Watts</label>
                        <div className="flex items-center gap-1 w-full justify-center">
                            <input
                                type="number"
                                value={appliance.watts}
                                onChange={handleWattageChange}
                                className="w-16 bg-transparent text-white border-b border-white/50 p-0 text-center text-base font-bold focus:ring-0 focus:border-primary placeholder-white/50 focus:outline-none"
                            />
                            <span className="text-xs font-bold">W</span>
                        </div>
                    </div>
                    <div className="bg-primary/20 text-foreground border-2 border-foreground p-2 rounded-sm flex flex-col items-center">
                        <label className="text-[10px] uppercase font-bold text-foreground/70">Surge Watts</label>
                        <div className="flex items-center gap-1 w-full justify-center">
                            <input
                                type="number"
                                value={appliance.surge_watts}
                                onChange={handleSurgeChange}
                                className="w-16 bg-transparent text-foreground border-b border-foreground/50 p-0 text-center text-base font-bold focus:ring-0 focus:border-foreground placeholder-foreground/50 focus:outline-none"
                            />
                            <span className="text-xs font-bold">W</span>
                        </div>
                    </div>
                </div>
            )}

            {/* Controls Grid */}
            <div className="tour-step-controls grid grid-cols-[3fr_2fr] gap-3 flex-grow">

                {/* Qty Control */}
                <div className="flex flex-col gap-1">
                    <label className="text-xs font-bold uppercase text-gray-600">Qty</label>
                    <div className="flex items-center border-2 border-foreground bg-background focus-within:bg-white h-9">
                        <button
                            onClick={() => handleQtyChange(-1)}
                            className="px-2 h-full hover:bg-primary border-r-2 border-foreground transition-colors flex items-center justify-center w-8"
                        >
                            <Minus className="w-3 h-3" />
                        </button>
                        <input
                            type="number"
                            className="w-full text-center border-none p-1 bg-transparent focus:ring-0 font-bold h-full appearance-none focus:outline-none text-base"
                            min="0"
                            value={appliance.quantity}
                            onChange={(e) => {
                                const val = parseInt(e.target.value);
                                if (!isNaN(val)) onUpdate({ ...appliance, quantity: Math.max(0, val) });
                            }}
                        />
                        <button
                            onClick={() => handleQtyChange(1)}
                            className="px-2 h-full hover:bg-primary border-l-2 border-foreground transition-colors flex items-center justify-center w-8"
                        >
                            <Plus className="w-3 h-3" />
                        </button>
                    </div>
                </div>

                {/* Hours Control */}
                <div className="flex flex-col gap-1">
                    <label className="text-xs font-bold uppercase text-gray-600">Hrs/Day</label>
                    <input
                        type="number"
                        className="w-full border-2 border-foreground bg-background focus:bg-white p-1 px-2 focus:ring-0 font-bold text-center h-9 focus:outline-none text-base"
                        min="0"
                        max="24"
                        value={appliance.hours_per_day}
                        onChange={handleHoursChange}
                    />
                </div>
            </div>
            
            {/* Advanced Settings Toggle */}
            <button 
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="tour-step-advanced mt-4 text-[10px] font-bold uppercase text-foreground/50 hover:text-primary tracking-widest flex items-center gap-1 self-start transition-colors cursor-pointer"
            >
                {showAdvanced ? "Hide Tech Specs" : "⚙️ Edit Tech Specs"}
            </button>
        </div>
    );
}
