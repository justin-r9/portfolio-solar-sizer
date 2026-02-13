import { NextResponse } from 'next/server';
import { Appliance } from '@/lib/validations/appliance';
import { v4 as uuidv4 } from 'uuid';

export async function GET() {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));

    // Simulate 10% error rate
    if (Math.random() < 0.1) {
        return NextResponse.json({ error: "Simulated Network Error" }, { status: 500 });
    }

    const presets: Appliance[] = [
        {
            id: uuidv4(),
            label: "Ceiling Fan",
            category: "Cooling",
            watts: 75,
            surge_watts: 100,
            quantity: 2,
            hours_per_day: 8
        },
        {
            id: uuidv4(),
            label: "LED TV 55\"",
            category: "Entertainment",
            watts: 120,
            surge_watts: 120,
            quantity: 1,
            hours_per_day: 6
        },
        {
            id: uuidv4(),
            label: "Refrigerator (Medium)",
            category: "Kitchen",
            watts: 200,
            surge_watts: 600,
            quantity: 1,
            hours_per_day: 24
        },
        {
            id: uuidv4(),
            label: "LED Bulb 9W",
            category: "Lighting",
            watts: 9,
            surge_watts: 9,
            quantity: 10,
            hours_per_day: 4
        }
    ];

    return NextResponse.json(presets);
}
