import { useReducer, createContext, useContext, ReactNode } from 'react';
import { Appliance } from '@/lib/validations/appliance';
import { calculateSystemSize, SystemResult } from '@/lib/calculations';

export type CalculatorState = {
    appliances: Appliance[];
    result: SystemResult | null;
    saved: boolean;
};

type Action =
    | { type: 'ADD_APPLIANCE'; payload: Appliance }
    | { type: 'REMOVE_APPLIANCE'; payload: string } // id
    | { type: 'UPDATE_APPLIANCE'; payload: Appliance }
    | { type: 'SET_APPLIANCES'; payload: Appliance[] }
    | { type: 'CALCULATE' }
    | { type: 'RESET' };

const initialState: CalculatorState = {
    appliances: [],
    result: null,
    saved: false,
};

function calculatorReducer(state: CalculatorState, action: Action): CalculatorState {
    let newState: CalculatorState;

    switch (action.type) {
        case 'ADD_APPLIANCE':
            newState = {
                ...state,
                appliances: [...state.appliances, action.payload],
                saved: false,
            };
            break;
        case 'REMOVE_APPLIANCE':
            newState = {
                ...state,
                appliances: state.appliances.filter(a => a.id !== action.payload),
                saved: false,
            };
            break;
        case 'UPDATE_APPLIANCE':
            newState = {
                ...state,
                appliances: state.appliances.map(a => a.id === action.payload.id ? action.payload : a),
                saved: false,
            };
            break;
        case 'SET_APPLIANCES':
            newState = {
                ...state,
                appliances: action.payload,
                saved: false,
            };
            break;
        case 'CALCULATE':
            newState = {
                ...state,
                result: calculateSystemSize(state.appliances),
                saved: true,
            };
            break;
        case 'RESET':
            newState = initialState;
            break;
        default:
            return state;
    }

    return newState;
}

// Context
const CalculatorContext = createContext<{
    state: CalculatorState;
    dispatch: React.Dispatch<Action>;
} | null>(null);

export function CalculatorProvider({ children }: { children: ReactNode }) {
    const [state, dispatch] = useReducer(calculatorReducer, initialState);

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
