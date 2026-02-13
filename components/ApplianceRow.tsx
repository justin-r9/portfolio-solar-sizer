import { Appliance } from "@/lib/validations/appliance";
import { NeoCard } from "./ui/NeoCard";
import { Minus, Plus, Trash2 } from "lucide-react";

interface ApplianceRowProps {
    appliance: Appliance;
    onUpdate: (appliance: Appliance) => void;
    onRemove: (id: string) => void;
}

export function ApplianceRow({ appliance, onUpdate, onRemove }: ApplianceRowProps) {

    const handleQtyChange = (delta: number) => {
        const newQty = appliance.quantity + delta;
        if (newQty < 1) return;
        onUpdate({ ...appliance, quantity: newQty });
    };

    const handleHoursChange = (delta: number) => {
        const newHours = Math.min(24, Math.max(0, appliance.hours_per_day + delta));
        onUpdate({ ...appliance, hours_per_day: newHours });
    };

    return (
        <NeoCard className="p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 transition-transform hover:-translate-y-1 hover:shadow-hard-lg group">
            <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                    <span className="bg-foreground text-white text-[10px] px-1 font-bold uppercase">{appliance.category}</span>
                    <h3 className="text-lg font-bold uppercase font-display">{appliance.label}</h3>
                </div>
                <div className="text-sm font-mono text-foreground/70 tabular-nums">
                    {appliance.watts}W (Run) / {appliance.surge_watts}W (Surge)
                </div>
            </div>

            <div className="flex items-end gap-6 w-full md:w-auto">
                {/* Quantity Control */}
                <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold uppercase text-foreground/60">Qty</label>
                    <div className="flex items-center border-2 border-foreground bg-surface h-10">
                        <button
                            onClick={() => handleQtyChange(-1)}
                            className="px-2 h-full hover:bg-primary border-r-2 border-foreground transition-colors flex items-center justify-center w-8"
                        >
                            <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-10 text-center font-mono font-bold">{appliance.quantity}</span>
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
                    <label className="text-[10px] font-bold uppercase text-foreground/60">Hrs/Day</label>
                    <div className="flex items-center border-2 border-foreground bg-surface h-10">
                        <button
                            onClick={() => handleHoursChange(-1)}
                            className="px-2 h-full hover:bg-primary border-r-2 border-foreground transition-colors flex items-center justify-center w-8"
                        >
                            <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-10 text-center font-mono font-bold">{appliance.hours_per_day}</span>
                        <button
                            onClick={() => handleHoursChange(1)}
                            className="px-2 h-full hover:bg-primary border-l-2 border-foreground transition-colors flex items-center justify-center w-8"
                        >
                            <Plus className="w-3 h-3" />
                        </button>
                    </div>
                </div>

                <button
                    onClick={() => onRemove(appliance.id)}
                    className="h-10 w-10 border-2 border-foreground bg-secondary text-white shadow-hard-sm hover:translate-y-[2px] hover:shadow-none active:translate-y-[4px] transition-all flex items-center justify-center ml-auto md:ml-0"
                >
                    <Trash2 className="w-4 h-4" />
                </button>
            </div>
        </NeoCard>
    );
}
