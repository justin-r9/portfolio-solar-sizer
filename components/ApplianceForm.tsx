import { useState } from "react";
import { NeoButton } from "./ui/NeoButton";
import { NeoInput } from "./ui/NeoInput";
import { NeoCard } from "./ui/NeoCard";
import { NeoSelect } from "./ui/NeoSelect";
import { Appliance, ApplianceCategorySchema } from "@/lib/validations/appliance";
import { PlusCircle } from "lucide-react";
import { v4 as uuidv4 } from 'uuid';

interface ApplianceFormProps {
    onAdd: (appliance: Appliance) => void;
}

export function ApplianceForm({ onAdd }: ApplianceFormProps) {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState<Partial<Appliance>>({
        label: "",
        category: "Custom",
        watts: 0,
        surge_watts: 0,
        quantity: 1,
        hours_per_day: 0,
    });

    const categories = ApplianceCategorySchema.options.map(c => ({ value: c, label: c }));

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        // Simulate Network Delay
        await new Promise(resolve => setTimeout(resolve, 500));

        // Basic Validation (Zod should handle this in a real validation layer, but simple check here)
        if (!formData.label || (formData.watts === undefined)) {
            setLoading(false);
            return;
        }

        const newAppliance: Appliance = {
            id: uuidv4(),
            label: formData.label,
            category: formData.category as Appliance['category'],
            watts: Number(formData.watts),
            surge_watts: Number(formData.surge_watts),
            quantity: Number(formData.quantity),
            hours_per_day: Number(formData.hours_per_day),
        };

        onAdd(newAppliance);
        setFormData({
            label: "",
            category: "Custom",
            watts: 0,
            surge_watts: 0,
            quantity: 1,
            hours_per_day: 0,
        });
        setLoading(false);
    };

    return (
        <NeoCard className="bg-surface relative overflow-hidden">
            {/* Diagonal stripe pattern decoration on top edge */}
            <div className="absolute top-0 left-0 w-full h-2 bg-hazard-stripe border-b-2 border-foreground opacity-50"></div>

            <h2 className="text-xl font-bold uppercase mb-6 mt-2 flex items-center gap-2">
                <PlusCircle className="w-6 h-6" /> Add Custom Load
            </h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <NeoInput
                        label="Appliance Name"
                        placeholder="E.g. Well Pump"
                        value={formData.label}
                        onChange={e => setFormData({ ...formData, label: e.target.value })}
                        required
                    />
                    <NeoSelect
                        label="Category"
                        options={categories}
                        value={formData.category}
                        onChange={e => setFormData({ ...formData, category: e.target.value as Appliance['category'] })}
                    />
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <NeoInput
                        label="Run Watts"
                        type="number"
                        min="0"
                        value={formData.watts || ''}
                        onChange={e => setFormData({ ...formData, watts: Number(e.target.value) })}
                        required
                    />
                    <NeoInput
                        label="Surge Watts"
                        type="number"
                        min="0"
                        value={formData.surge_watts || ''}
                        onChange={e => setFormData({ ...formData, surge_watts: Number(e.target.value) })}
                        required
                    />
                    <NeoInput
                        label="Quantity"
                        type="number"
                        min="1"
                        value={formData.quantity}
                        onChange={e => setFormData({ ...formData, quantity: Number(e.target.value) })}
                        required
                    />
                    <NeoInput
                        label="Hrs/Day"
                        type="number"
                        min="0"
                        max="24"
                        value={formData.hours_per_day}
                        onChange={e => setFormData({ ...formData, hours_per_day: Number(e.target.value) })}
                        required
                    />
                </div>

                <NeoButton type="submit" isLoading={loading} className="mt-2 text-md py-4">
                    Add to System
                </NeoButton>
            </form>
        </NeoCard>
    );
}
