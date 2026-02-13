import { Appliance } from "./validations/appliance";

export interface SystemResult {
    total_running_watts: number;
    max_surge_watts: number;
    total_daily_wh: number;
    inverter: {
        rating_kva: number;
        voltage: 24 | 48;
        type: string;
        rationale: string;
    };
    battery: {
        total_capacity_ah: number;  // @ 12V equivalent
        count: number;
        voltage: 12;
        rating_ah: 200;
        rationale: string;
    };
    panels: {
        count: number;
        rating_w: 450;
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

    const standard_sizes_kva = [1, 2.5, 3.5, 5, 7.5, 10, 15];
    // Find first size >= required_kva
    const recommended_kva = standard_sizes_kva.find(k => k >= required_kva) || 15;

    const system_voltage: 24 | 48 = recommended_kva >= 5 ? 48 : 24;

    const inverter_rationale = `Continuous Load: ${(va_continuous / 1000).toFixed(2)}kVA\nSurge Requirement: ${(va_surge / 1000).toFixed(2)}kVA (Based on ${estimated_surge_load}W peak)\nSelected ${recommended_kva}kVA to satisfy both.`;

    // ------------------------------------------------------------------------
    // 2. BATTERY BANK SIZING (Hybrid Constraint Method)
    // ------------------------------------------------------------------------

    // Global Constants
    const BATTERY_VOLTAGE = 12;
    const BATTERY_AH = 200;
    const DOD = 0.5; // Lead Acid
    const INVERTER_EFFICIENCY = 0.85;
    const C_RATE_LIMIT = 0.2; // Max 40A per string

    // A. Energy Capacity Requirement
    const total_daily_wh = appliances.reduce((sum, app) => sum + (app.watts * app.quantity * app.hours_per_day), 0);
    // Formula: Total_Daily_Wh / (Battery_Voltage * Battery_Ah * DoD)
    // This gives number of 12V batteries needed for energy
    const required_batteries_energy = total_daily_wh / (BATTERY_VOLTAGE * BATTERY_AH * DOD);

    // B. Discharge Amperage Requirement
    // 1. Load Amps = (Total_Watts / System_Voltage) / Inverter_Efficiency
    const load_amps = (total_running_watts / system_voltage) / INVERTER_EFFICIENCY;

    // 2. Max String Amps = Battery_Ah * C_Rate_Limit
    const max_string_amps = BATTERY_AH * C_RATE_LIMIT;

    // 3. Parallel Strings Needed
    const parallel_strings = Math.ceil(load_amps / max_string_amps);

    // 4. Total Batteries (Amps) = Parallel_Strings * (System_Voltage / 12)
    const batteries_per_string = system_voltage / 12;
    const required_batteries_amps = parallel_strings * batteries_per_string;

    // C. Final Selection
    let final_battery_count = Math.ceil(Math.max(required_batteries_energy, required_batteries_amps));

    // Force Multiples of String Count
    // For 24V, multiple of 2. For 48V, multiple of 4.
    const string_size = system_voltage / 12; // 2 or 4
    if (final_battery_count % string_size !== 0) {
        final_battery_count += (string_size - (final_battery_count % string_size));
    }
    // Min constraint (at least one string) happens naturally via checks, but good to ensure
    if (final_battery_count < string_size) final_battery_count = string_size;

    const battery_rationale = `Energy Needs: ${required_batteries_energy.toFixed(1)} batteries\nAmperage Needs: ${required_batteries_amps.toFixed(1)} batteries (${load_amps.toFixed(1)}A load vs ${max_string_amps}A limit/string)\nSelected ${final_battery_count} units (Multiple of ${string_size} for ${system_voltage}V).`;

    // ------------------------------------------------------------------------
    // 3. SOLAR ARRAY SIZING (Recovery Method)
    // ------------------------------------------------------------------------
    // Formula: (Total_Daily_Wh * Recovery_Factor) / (Peak_Sun_Hours * Panel_Watts)
    const RECOVERY_FACTOR = 1.5;
    const PEAK_SUN_HOURS = 4.5;
    const PANEL_WATTS = 450;

    const panel_count_raw = (total_daily_wh * RECOVERY_FACTOR) / (PEAK_SUN_HOURS * PANEL_WATTS);
    const panel_count = Math.ceil(panel_count_raw);

    const solar_rationale = `Daily Load: ${(total_daily_wh / 1000).toFixed(1)}kWh\nTarget Generation: ${((total_daily_wh * RECOVERY_FACTOR) / 1000).toFixed(1)}kWh (1.5x factor)\nRequires ${panel_count_raw.toFixed(1)} panels @ 450W with 4.5 sun hours.`;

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
            total_capacity_ah: final_battery_count * 200, // Total Ah if parallel... strictly speaking layout dependent, but total capacity is count * 200 for calculation? No, total capacity of bank.
            // Actually, Total Capacity Ah usually refers to the bank size.
            // If 4 batteries 200Ah 12V.
            // 24V system -> 2 series, 2 parallel. -> 24V @ 400Ah.
            // 48V system -> 4 series, 1 parallel -> 48V @ 200Ah.
            // Let's stick to simple count for display or aggregate energy. 
            // The previous code returned `battery_count * 200` which implies summing all batteries? 
            // Let's return total count and standard rating.
            // To be precise with "Total Capacity Ah" for the bank:
            // parallel_strings * 200.
            // We calculated `final_battery_count`.
            // `parallel_strings_actual = final_battery_count / string_size`.
            // `total_bank_ah = parallel_strings_actual * 200`.
            count: final_battery_count,
            voltage: 12, // Individual battery voltage
            rating_ah: 200,
            rationale: battery_rationale
        },
        panels: {
            count: panel_count,
            rating_w: 450,
            total_w: panel_count * 450,
            rationale: solar_rationale
        }
    };
}
