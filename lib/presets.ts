import { Appliance } from "./validations/appliance";

export type AppliancePreset = Omit<Appliance, "id" | "quantity" | "hours_per_day"> & { icon: string };

export const APPLIANCE_PRESETS: AppliancePreset[] = [
    { label: "Ceiling Fan", category: "Cooling", watts: 75, surge_watts: 150, icon: "fan" },
    { label: "Standing Fan", category: "Cooling", watts: 65, surge_watts: 120, icon: "fan" },
    { label: "Inverter AC (1HP)", category: "Cooling", watts: 900, surge_watts: 1200, icon: "airvent" },
    { label: "Inverter AC (1.5HP)", category: "Cooling", watts: 1200, surge_watts: 1800, icon: "airvent" },
    { label: "LED Bulb", category: "Lighting", watts: 9, surge_watts: 9, icon: "lightbulb" },
    { label: "Phone Charger", category: "Living Room", watts: 15, surge_watts: 15, icon: "smartphone" },
    { label: "Laptop Charger", category: "Office", watts: 65, surge_watts: 65, icon: "laptop" },
    { label: "TV (55\" LED)", category: "Entertainment", watts: 120, surge_watts: 120, icon: "tv" },
    { label: "Decoder / Sound", category: "Entertainment", watts: 50, surge_watts: 50, icon: "speaker" },
    { label: "Fridge (Medium)", category: "Kitchen", watts: 200, surge_watts: 1200, icon: "fridge" },
    { label: "Deep Freezer", category: "Kitchen", watts: 250, surge_watts: 1500, icon: "fridge" },
    { label: "Washing Machine", category: "Kitchen", watts: 500, surge_watts: 1500, icon: "washingmachine" },
    { label: "Pumping Machine (0.5HP)", category: "Pumping", watts: 375, surge_watts: 1500, icon: "zap" },
    { label: "Pumping Machine (1HP)", category: "Pumping", watts: 750, surge_watts: 3000, icon: "zap" },
    { label: "Microwave", category: "Kitchen", watts: 1200, surge_watts: 1800, icon: "zap" },
    { label: "Custom Load", category: "Custom", watts: 100, surge_watts: 100, icon: "zap" },
];
