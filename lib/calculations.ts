import { Appliance } from "./validations/appliance";

export interface SystemResult {
    total_running_watts: number;
    max_surge_watts: number;
    total_daily_wh: number;
    inverter: {
        rating_kva: number;
        voltage: number;
        type: string;
        rationale: string;
    };
    battery: {
        total_capacity_ah: number;
        count: number;
        voltage: number;
        rating_ah: number;
        rationale: string;
    };
    panels: {
        count: number;
        rating_w: number;
        total_w: number;
        rationale: string;
    };
}

export function calculateSystemSize(appliances: Appliance[]): SystemResult {
    // ------------------------------------------------------------------------
    // 1. INVERTER SIZING (Dual-Threshold Method)
    // ------------------------------------------------------------------------
    const total_running_watts = appliances.reduce((sum, app) => sum + (app.watts * app.quantity), 0);

    if (total_running_watts === 0) {
        return {
            total_running_watts: 0,
            max_surge_watts: 0,
            total_daily_wh: 0,
            inverter: { rating_kva: 0, voltage: 24, type: "N/A", rationale: "No Load Detected." },
            battery: { total_capacity_ah: 0, count: 0, voltage: 12, rating_ah: 200, rationale: "No Load Detected." },
            panels: { count: 0, rating_w: 450, total_w: 0, rationale: "No Load Detected." }
        };
    }

    // Find item with highest individual surge
    let max_surge_item_watts = 0;
    let max_surge_item_running = 0;

    appliances.forEach(app => {
        if (app.surge_watts > max_surge_item_watts) {
            max_surge_item_watts = app.surge_watts;
            max_surge_item_running = app.watts;
        }
    });

    // A. Continuous Load requirement (VA)
    const POWER_FACTOR = 0.8;
    const va_continuous = total_running_watts / POWER_FACTOR;

    // B. Surge Load Requirement (VA)
    // Formula: (Max_Surge_Item + (Total_Watts - Max_Surge_Running_Watts)) / Surge_Ratio
    const SURGE_RATIO = 2.0;
    const estimated_surge_load = max_surge_item_watts + (total_running_watts - max_surge_item_running);
    const va_surge = estimated_surge_load / SURGE_RATIO;

    // C. Final Selection
    const required_kva = Math.max(va_continuous, va_surge) / 1000;

    const standard_sizes_kva = [0.3, 0.5, 0.8, 1, 1.5, 2, 2.5, 3.5, 5, 7.5, 10, 15];
    // Find first size >= required_kva
    const recommended_kva = standard_sizes_kva.find(k => k >= required_kva) || 15;

    let system_voltage: number = 12;
    if (recommended_kva >= 5) system_voltage = 48;
    else if (recommended_kva >= 1.5) system_voltage = 24;
    else system_voltage = 12;

    const inverter_rationale = `Continuous Load: ${(va_continuous / 1000).toFixed(2)}kVA\nSurge Requirement: ${(va_surge / 1000).toFixed(2)}kVA (Based on ${estimated_surge_load}W peak)\nSelected ${recommended_kva}kVA (${system_voltage}V) to satisfy both.`;

    // ------------------------------------------------------------------------
    // 2. BATTERY BANK SIZING (Dynamic Tiering Method)
    // ------------------------------------------------------------------------

    // Global Constants
    const DOD = 0.5; // Lead Acid / Deep Cycle standard
    const INVERTER_EFFICIENCY = 0.85;
    const C_RATE_LIMIT = 0.2; // Max discharge rate per string

    // A. Energy Capacity Requirement
    const total_daily_wh = appliances.reduce((sum, app) => sum + (app.watts * app.quantity * app.hours_per_day), 0);
    
    const string_size = system_voltage / 12; // Number of 12V batteries in series
    
    let selected_battery_ah = 200;
    let final_battery_count = 0;
    let battery_rationale = "";

    const battery_sizes_ah = [18, 40, 65, 100, 150, 200, 220];

    for (const ah of battery_sizes_ah) {
        // 1. Energy requirement in terms of number of strings of this Ah
        const energy_wh_per_string = system_voltage * ah * DOD;
        const required_strings_energy = total_daily_wh > 0 ? Math.ceil(total_daily_wh / energy_wh_per_string) : 0;
        
        // 2. Amp requirement
        const load_amps = total_running_watts > 0 ? (total_running_watts / system_voltage) / INVERTER_EFFICIENCY : 0;
        const max_string_amps = ah * C_RATE_LIMIT;
        const required_strings_amps = load_amps > 0 ? Math.ceil(load_amps / max_string_amps) : 0;
        
        const parallel_strings = Math.max(required_strings_energy, required_strings_amps, 1);
        
        // If this battery size requires <= 2 parallel strings, or it's the largest battery available
        if (parallel_strings <= 2 || ah === 220) {
            selected_battery_ah = ah;
            final_battery_count = parallel_strings * string_size;
            if (total_daily_wh === 0 && total_running_watts === 0) final_battery_count = 0;
            
            battery_rationale = `Energy Needs: ${(total_daily_wh / energy_wh_per_string).toFixed(1)} strings\nAmperage Needs: ${(load_amps / max_string_amps).toFixed(1)} strings (${load_amps.toFixed(1)}A load vs ${max_string_amps}A limit/string)\nSelected ${final_battery_count} units of 12V ${ah}Ah (${parallel_strings} parallel string(s) of ${string_size} in series).`;
            break;
        }
    }

    // ------------------------------------------------------------------------
    // 3. SOLAR ARRAY SIZING (Dynamic Panel Method)
    // ------------------------------------------------------------------------
    // Formula: (Total_Daily_Wh * Recovery_Factor) / (Peak_Sun_Hours * Panel_Watts)
    const RECOVERY_FACTOR = 1.5;
    const PEAK_SUN_HOURS = 4.5;
    
    const panel_sizes_w = [100, 150, 200, 250, 300, 400, 450, 550, 600];
    
    let selected_panel_w = 450;
    let panel_count = 0;
    let solar_rationale = "";

    const target_generation_wh = total_daily_wh * RECOVERY_FACTOR;
    const required_total_panel_w = target_generation_wh / PEAK_SUN_HOURS;

    for (const w of panel_sizes_w) {
        const count = required_total_panel_w > 0 ? Math.ceil(required_total_panel_w / w) : 0;
        // If the count is reasonable (<= 4) or it's the biggest panel
        if (count <= 4 || w === 600) {
            selected_panel_w = w;
            panel_count = count;
            
            // Ensure at least 1 panel if there's any load, even if daily Wh is extremely small
            if (panel_count === 0 && total_running_watts > 0) {
                panel_count = 1;
                selected_panel_w = 100;
            }
            
            solar_rationale = `Daily Load: ${(total_daily_wh / 1000).toFixed(1)}kWh\nTarget Generation: ${(target_generation_wh / 1000).toFixed(1)}kWh (1.5x factor)\nRequires ${(required_total_panel_w / w).toFixed(1)} panels @ ${selected_panel_w}W with 4.5 sun hours.`;
            break;
        }
    }

    return {
        total_running_watts,
        max_surge_watts: estimated_surge_load,
        total_daily_wh,
        inverter: {
            rating_kva: recommended_kva,
            voltage: system_voltage,
            type: "Hybrid Pure Sine Wave",
            rationale: inverter_rationale
        },
        battery: {
            total_capacity_ah: (final_battery_count / string_size) * selected_battery_ah, // Total Ah of the bank (parallel strings * unit Ah)
            count: final_battery_count,
            voltage: 12, // Individual battery voltage
            rating_ah: selected_battery_ah,
            rationale: battery_rationale
        },
        panels: {
            count: panel_count,
            rating_w: selected_panel_w,
            total_w: panel_count * selected_panel_w,
            rationale: solar_rationale
        }
    };
}
