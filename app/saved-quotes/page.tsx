"use client";
import { useEffect, useState } from "react";
import { StickyHeader } from "@/components/Layout/StickyHeader";
import { SystemResult } from "@/lib/calculations";
import { Appliance } from "@/lib/validations/appliance";
import Link from "next/link";
import { ArrowLeft, Trash2, Download } from "lucide-react";
import { useCalculator } from "@/hooks/useCalculator";
import { useRouter } from "next/navigation";

interface SavedQuote {
  id: string;
  name: string;
  date: string;
  result: SystemResult;
  appliances: Appliance[];
}

export default function SavedQuotesPage() {
    const [quotes, setQuotes] = useState<SavedQuote[]>([]);
    const { dispatch } = useCalculator();
    const router = useRouter();

    useEffect(() => {
        const savedStr = localStorage.getItem('gorosei_saved_quotes');
        if (savedStr) {
            try {
                const parsed = JSON.parse(savedStr);
                setTimeout(() => setQuotes(parsed), 0);
            } catch (e) {
                console.error(e);
            }
        }
    }, []);

    const handleDelete = (id: string) => {
        const updated = quotes.filter(q => q.id !== id);
        setQuotes(updated);
        localStorage.setItem('gorosei_saved_quotes', JSON.stringify(updated));
    };

    const handleLoad = (quote: SavedQuote) => {
        dispatch({ type: 'SET_APPLIANCES', payload: quote.appliances });
        router.push('/calculator');
    };

    return (
        <div className="min-h-screen bg-background flex flex-col font-body">
            <StickyHeader />
            <main className="flex-grow w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
                <Link href="/calculator" className="inline-flex items-center gap-1 text-sm font-bold uppercase hover:text-primary transition-colors mb-6 border-b-2 border-transparent hover:border-primary cursor-pointer">
                    <ArrowLeft className="w-4 h-4" /> Back to Calculator
                </Link>
                
                <h1 className="text-4xl font-black uppercase font-display tracking-tight leading-none mb-8">Saved Quotes</h1>

                {quotes.length === 0 ? (
                    <div className="bg-surface border-2 border-dashed border-foreground p-8 text-center rounded-lg">
                        <p className="text-foreground/70 font-bold uppercase mb-4">You have no saved quotes yet.</p>
                        <Link href="/calculator" className="bg-primary px-6 py-3 font-bold uppercase border-2 border-foreground shadow-hard hover:-translate-y-1 transition-transform inline-block cursor-pointer">
                            Start Sizing
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {quotes.map(quote => (
                            <div key={quote.id} className="bg-white border-2 border-foreground p-5 shadow-hard flex flex-col gap-4 group">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="text-xl font-bold uppercase font-display">{quote.name}</h3>
                                        <span className="text-xs font-mono text-foreground/50">{quote.date}</span>
                                    </div>
                                    <button 
                                        onClick={() => handleDelete(quote.id)}
                                        className="text-red-500 hover:bg-red-50 p-2 rounded cursor-pointer transition-colors"
                                        title="Delete Quote"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </div>

                                <div className="bg-surface p-3 border-2 border-foreground/20 text-sm space-y-1">
                                    <div className="flex justify-between">
                                        <span className="font-bold text-foreground/70 uppercase text-xs">Total Load:</span>
                                        <span className="font-mono">{quote.result.total_running_watts.toLocaleString()}W</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="font-bold text-foreground/70 uppercase text-xs">Daily Energy:</span>
                                        <span className="font-mono">{(quote.result.total_daily_wh / 1000).toFixed(1)}kWh</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="font-bold text-foreground/70 uppercase text-xs">Battery:</span>
                                        <span className="font-mono">{quote.result.battery.count}x {quote.result.battery.rating_ah}Ah</span>
                                    </div>
                                </div>

                                <button 
                                    onClick={() => handleLoad(quote)}
                                    className="w-full mt-auto bg-primary text-foreground py-3 font-bold uppercase tracking-wider hover:bg-yellow-400 transition-colors border-2 border-foreground flex items-center justify-center gap-2 shadow-hard-sm active:translate-y-[2px] active:translate-x-[2px] active:shadow-none cursor-pointer"
                                >
                                    <Download className="w-4 h-4" /> Load System
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}
