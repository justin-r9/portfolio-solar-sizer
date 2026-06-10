"use client";
import { useReducer, createContext, useContext, ReactNode, useEffect } from 'react';
import { Appliance } from '@/lib/validations/appliance';
import { calculateSystemSize, SystemResult } from '@/lib/calculations';

export type CalculatorState = {
    appliances: Appliance[];
    result: SystemResult | null;
    saved: boolean;
    isLoaded: boolean;
};

type Action =
    | { type: 'ADD_APPLIANCE'; payload: Appliance }
    | { type: 'REMOVE_APPLIANCE'; payload: string } // id
    | { type: 'UPDATE_APPLIANCE'; payload: Appliance }
    | { type: 'SET_APPLIANCES'; payload: Appliance[] }
    | { type: 'CALCULATE' }
    | { type: 'SET_LOADED' }
    | { type: 'RESET' };

const initialState: CalculatorState = {
    appliances: [
        {
            id: 'default-tv',
            category: 'Entertainment',
            label: 'Television (32-inch)',
            watts: 50,
            surge_watts: 50,
            quantity: 1,
            hours_per_day: 6
        }
    ],
    result: null,
    saved: false,
    isLoaded: false,
};

function calculatorReducer(state: CalculatorState, action: Action): CalculatorState {
    switch (action.type) {
        case 'ADD_APPLIANCE': {
            const added = [...state.appliances, action.payload];
            return {
                ...state,
                appliances: added,
                result: calculateSystemSize(added),
                saved: false,
            };
        }
        case 'REMOVE_APPLIANCE': {
            const removed = state.appliances.filter(a => a.id !== action.payload);
            return {
                ...state,
                appliances: removed,
                result: calculateSystemSize(removed),
                saved: false,
            };
        }
        case 'UPDATE_APPLIANCE': {
            const updated = state.appliances.map(a => a.id === action.payload.id ? action.payload : a);
            return {
                ...state,
                appliances: updated,
                result: calculateSystemSize(updated),
                saved: false,
            };
        }
        case 'SET_APPLIANCES': {
            return {
                ...state,
                appliances: action.payload,
                result: calculateSystemSize(action.payload),
                saved: false,
            };
        }
        case 'CALCULATE':
            return {
                ...state,
                result: calculateSystemSize(state.appliances),
                saved: true,
            };
        case 'SET_LOADED':
            return {
                ...state,
                isLoaded: true,
            };
        case 'RESET':
            return initialState;
        default:
            return state;
    }
}

// Context
const CalculatorContext = createContext<{
    state: CalculatorState;
    dispatch: React.Dispatch<Action>;
} | null>(null);

export function CalculatorProvider({ children }: { children: ReactNode }) {
    const [state, dispatch] = useReducer(calculatorReducer, initialState);

    // Load from localStorage on mount
    useEffect(() => {
        try {
            const saved = localStorage.getItem('iyidobi_appliances');
            if (saved) {
                const appliances = JSON.parse(saved);
                if (Array.isArray(appliances) && appliances.length > 0) {
                    dispatch({ type: 'SET_APPLIANCES', payload: appliances });
                }
            }
        } catch (e) {
            console.error("Failed to load appliances from local storage", e);
        } finally {
            dispatch({ type: 'SET_LOADED' });
        }
    }, []);

    // Save to localStorage whenever appliances change
    useEffect(() => {
        try {
            localStorage.setItem('iyidobi_appliances', JSON.stringify(state.appliances));
        } catch (e) {
            console.error("Failed to save appliances to local storage", e);
        }
    }, [state.appliances]);

    return (
        <CalculatorContext.Provider value={{ state, dispatch }}>
            {children}
        </CalculatorContext.Provider>
    );
}

export function useCalculator() {
    const context = useContext(CalculatorContext);
    if (!context) {
        throw new Error("useCalculator must be used within a CalculatorProvider");
    }
    return context;
}
