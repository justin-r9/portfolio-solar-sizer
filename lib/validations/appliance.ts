import { z } from 'zod';

export const ApplianceCategorySchema = z.enum([
    'Kitchen',
    'Cooling',
    'Lighting',
    'Living Room',
    'Pumping',
    'Office',
    'Entertainment',
    'Heating',
    'Custom'
]);

export const ApplianceSchema = z.object({
    id: z.string(),
    category: ApplianceCategorySchema,
    label: z.string().min(1, "Label is required"),
    watts: z.number().nonnegative("Wattage cannot be negative"),
    surge_watts: z.number().nonnegative("Surge wattage cannot be negative"),
    quantity: z.number().int().min(1, "Quantity must be at least 1"),
    hours_per_day: z.number().min(0).max(24, "Hours must be between 0 and 24"),
});

export type Appliance = z.infer<typeof ApplianceSchema>;
export type ApplianceCategory = z.infer<typeof ApplianceCategorySchema>;

export const ApplianceArraySchema = z.array(ApplianceSchema);
