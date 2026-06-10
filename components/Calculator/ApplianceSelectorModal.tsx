import { useState } from "react";
import { X, Plus, Package } from "lucide-react";
import { APPLIANCE_PRESETS, BUNDLES, AppliancePreset } from "@/lib/presets";
import { v4 as uuidv4 } from "uuid";
import { Appliance } from "@/lib/validations/appliance";

interface ApplianceSelectorModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAdd: (appliances: Appliance[]) => void;
    onReplace: (appliances: Appliance[]) => void;
}

export function ApplianceSelectorModal({ isOpen, onClose, onAdd, onReplace }: ApplianceSelectorModalProps) {
    const [activeTab, setActiveTab] = useState<"bundles" | "individual">("bundles");

    if (!isOpen) return null;

    const handleAddPreset = (preset: AppliancePreset) => {
        onAdd([{
            id: uuidv4(),
            category: preset.category,
            label: preset.label,
            watts: preset.watts,
            surge_watts: preset.surge_watts,
            quantity: 1,
            hours_per_day: 4
        }]);
        onClose();
    };

    const handleAddBundle = (bundle: typeof BUNDLES[0]) => {
        const items = bundle.items.map(item => {
            const preset = APPLIANCE_PRESETS.find(p => p.label === item.preset);
            if (!preset) return null;
            return {
                id: uuidv4(),
                category: preset.category,
                label: preset.label,
                watts: preset.watts,
                surge_watts: preset.surge_watts,
                quantity: item.quantity,
                hours_per_day: item.hours
            } as Appliance;
        }).filter(Boolean) as Appliance[];
        onReplace(items);
        onClose();
    };

    // Group presets by category
    const categories = Array.from(new Set(APPLIANCE_PRESETS.map(p => p.category)));
    const presetsByCategory = categories.reduce((acc, cat) => {
        acc[cat] = APPLIANCE_PRESETS.filter(p => p.category === cat);
        return acc;
    }, {} as Record<string, AppliancePreset[]>);

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-white w-full max-w-4xl max-h-[90vh] flex flex-col border-4 border-foreground shadow-hard-lg">
                
                {/* Header */}
                <div className="bg-foreground text-white p-4 flex justify-between items-center flex-shrink-0">
                    <h2 className="text-xl font-bold uppercase tracking-wider font-display">Add Appliances</h2>
                    <button onClick={onClose} className="hover:bg-white/20 p-1 rounded transition-colors">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex border-b-2 border-foreground flex-shrink-0 bg-surface">
                    <button 
                        className={`flex-1 py-4 font-bold uppercase tracking-wider transition-colors border-r-2 border-foreground ${activeTab === 'bundles' ? 'bg-primary text-foreground' : 'hover:bg-primary/20 text-foreground/70'}`}
                        onClick={() => setActiveTab('bundles')}
                    >
                        Quick Bundles
                    </button>
                    <button 
                        className={`flex-1 py-4 font-bold uppercase tracking-wider transition-colors ${activeTab === 'individual' ? 'bg-primary text-foreground' : 'hover:bg-primary/20 text-foreground/70'}`}
                        onClick={() => setActiveTab('individual')}
                    >
                        Individual Items
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6 bg-surface">
                    {activeTab === 'bundles' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {BUNDLES.map(bundle => (
                                <div key={bundle.id} className="bg-white border-2 border-foreground p-5 rounded-lg shadow-hard hover:-translate-y-1 transition-transform cursor-pointer group flex flex-col h-full" onClick={() => handleAddBundle(bundle)}>
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="bg-primary/20 p-2 rounded border-2 border-foreground group-hover:bg-primary transition-colors">
                                            <Package className="w-6 h-6" />
                                        </div>
                                        <h3 className="text-xl font-bold uppercase font-display">{bundle.name}</h3>
                                    </div>
                                    <p className="text-sm font-medium text-foreground/70 mb-4">{bundle.description}</p>
                                    <div className="mt-auto border-t-2 border-dashed border-foreground/20 pt-3">
                                        <span className="text-xs font-bold uppercase tracking-wider text-foreground/50">Includes {bundle.items.length} items</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {activeTab === 'individual' && (
                        <div className="space-y-8">
                            {categories.map(category => (
                                <div key={category}>
                                    <h3 className="text-lg font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                                        <div className="w-2 h-2 bg-primary"></div> {category}
                                    </h3>
                                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                        {presetsByCategory[category].map(preset => (
                                            <div 
                                                key={preset.label} 
                                                className="bg-white border-2 border-foreground p-3 rounded-lg shadow-hard-sm hover:shadow-hard hover:-translate-y-1 transition-all cursor-pointer flex flex-col items-center text-center group"
                                                onClick={() => handleAddPreset(preset)}
                                            >
                                                <div className="bg-surface w-12 h-12 rounded-full border-2 border-foreground flex items-center justify-center mb-3 group-hover:bg-primary transition-colors">
                                                    <Plus className="w-5 h-5 text-foreground/50 group-hover:text-foreground transition-colors" />
                                                </div>
                                                <span className="font-bold text-sm uppercase leading-tight group-hover:text-primary transition-colors">{preset.label}</span>
                                                <span className="text-[10px] font-mono text-foreground/50 mt-1">{preset.watts}W</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
