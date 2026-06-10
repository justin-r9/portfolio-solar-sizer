import { Appliance } from "./validations/appliance";

export type AppliancePreset = Omit<Appliance, "id" | "quantity" | "hours_per_day"> & { icon: string };

export const APPLIANCE_PRESETS: AppliancePreset[] = [
    // Cooling
    { label: "Ceiling Fan", category: "Cooling", watts: 75, surge_watts: 150, icon: "fan" },
    { label: "Standing Fan", category: "Cooling", watts: 65, surge_watts: 120, icon: "fan" },
    { label: "Inverter AC (1HP)", category: "Cooling", watts: 900, surge_watts: 1200, icon: "airvent" },
    { label: "Inverter AC (1.5HP)", category: "Cooling", watts: 1200, surge_watts: 1800, icon: "airvent" },
    { label: "Non-Inverter AC (1HP)", category: "Cooling", watts: 1200, surge_watts: 3500, icon: "airvent" },

    // Lighting
    { label: "LED Bulb", category: "Lighting", watts: 9, surge_watts: 9, icon: "lightbulb" },
    { label: "Energy Saver Bulb", category: "Lighting", watts: 20, surge_watts: 20, icon: "lightbulb" },

    // Kitchen
    { label: "Fridge (Small Bedside)", category: "Kitchen", watts: 100, surge_watts: 300, icon: "fridge" },
    { label: "Fridge (Medium Standard)", category: "Kitchen", watts: 200, surge_watts: 1200, icon: "fridge" },
    { label: "Fridge (Large Double Door)", category: "Kitchen", watts: 400, surge_watts: 1500, icon: "fridge" },
    { label: "Deep Freezer (Small)", category: "Kitchen", watts: 200, surge_watts: 1000, icon: "fridge" },
    { label: "Deep Freezer (Large)", category: "Kitchen", watts: 300, surge_watts: 1500, icon: "fridge" },
    { label: "Microwave", category: "Kitchen", watts: 1200, surge_watts: 1800, icon: "zap" },
    { label: "Washing Machine", category: "Kitchen", watts: 500, surge_watts: 1500, icon: "washingmachine" },

    // Entertainment & Living
    { label: "TV (Small 32\")", category: "Entertainment", watts: 50, surge_watts: 50, icon: "tv" },
    { label: "TV (Medium 43\"-55\")", category: "Entertainment", watts: 120, surge_watts: 120, icon: "tv" },
    { label: "TV (Large 65\"+)", category: "Entertainment", watts: 150, surge_watts: 150, icon: "tv" },
    { label: "Decoder / Sound", category: "Entertainment", watts: 50, surge_watts: 50, icon: "speaker" },
    { label: "Phone Charger", category: "Living Room", watts: 15, surge_watts: 15, icon: "smartphone" },

    // Home Office
    { label: "Laptop", category: "Office", watts: 65, surge_watts: 65, icon: "laptop" },
    { label: "Desktop PC", category: "Office", watts: 250, surge_watts: 250, icon: "laptop" },

    // Heavy Duty
    { label: "Water Pump (0.5HP)", category: "Pumping", watts: 375, surge_watts: 1500, icon: "zap" },
    { label: "Water Pump (1HP)", category: "Pumping", watts: 750, surge_watts: 3000, icon: "zap" },
    { label: "Water Pump (1.5HP)", category: "Pumping", watts: 1100, surge_watts: 4500, icon: "zap" },

    { label: "Custom Load", category: "Custom", watts: 100, surge_watts: 100, icon: "zap" },
];

export const BUNDLES = [
    {
        id: "studio-basics",
        name: "1-Bedroom / Studio Basics",
        description: "Perfect for a small apartment. Includes lights, fan, medium fridge, and TV.",
        items: [
            { preset: "LED Bulb", quantity: 5, hours: 8 },
            { preset: "Standing Fan", quantity: 2, hours: 8 },
            { preset: "TV (Medium 43\"-55\")", quantity: 1, hours: 6 },
            { preset: "Fridge (Medium Standard)", quantity: 1, hours: 12 },
            { preset: "Phone Charger", quantity: 2, hours: 4 }
        ]
    },
    {
        id: "three-bed-standard",
        name: "3-Bedroom Standard",
        description: "A comfortable family home setup with a deep freezer and water pump.",
        items: [
            { preset: "LED Bulb", quantity: 15, hours: 6 },
            { preset: "Ceiling Fan", quantity: 4, hours: 8 },
            { preset: "TV (Medium 43\"-55\")", quantity: 2, hours: 6 },
            { preset: "Fridge (Large Double Door)", quantity: 1, hours: 12 },
            { preset: "Deep Freezer (Large)", quantity: 1, hours: 12 },
            { preset: "Water Pump (0.5HP)", quantity: 1, hours: 2 },
            { preset: "Phone Charger", quantity: 4, hours: 4 }
        ]
    },
    {
        id: "heavy-duty-ac",
        name: "Home with AC",
        description: "Includes an Inverter AC for the bedroom, along with standard appliances.",
        items: [
            { preset: "LED Bulb", quantity: 10, hours: 6 },
            { preset: "Ceiling Fan", quantity: 3, hours: 8 },
            { preset: "TV (Medium 43\"-55\")", quantity: 1, hours: 6 },
            { preset: "Fridge (Large Double Door)", quantity: 1, hours: 12 },
            { preset: "Inverter AC (1HP)", quantity: 1, hours: 8 },
            { preset: "Water Pump (1HP)", quantity: 1, hours: 2 }
        ]
    }
];
