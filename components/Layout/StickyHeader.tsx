import Link from "next/link";
import { Zap } from "lucide-react";

export function StickyHeader() {
    return (
        <header className="sticky top-0 z-50 w-full border-b-2 border-foreground bg-background">
            <div className="h-4 w-full bg-hazard-stripe border-b-2 border-foreground"></div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-3 group">
                    <div className="bg-primary w-10 h-10 border-2 border-foreground shadow-hard flex items-center justify-center transform -rotate-12 group-hover:rotate-0 transition-transform">
                        <Zap className="text-foreground w-6 h-6 fill-current" />
                    </div>
                    <h1 className="text-2xl font-bold tracking-tight uppercase font-display">
                        Gorosei <span className="bg-foreground text-primary px-1">Sizer</span>{" "}
                        <span className="text-sm font-normal ml-1 opacity-70 font-body">v1.0</span>
                    </h1>
                </Link>
                <div className="hidden md:flex items-center gap-4">
                    <Link href="/saved-quotes" className="text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors flex items-center gap-1 cursor-pointer border-b-2 border-transparent hover:border-primary">
                        💾 Saved Quotes
                    </Link>
                    <button 
                        onClick={() => {
                            localStorage.removeItem('gorosei_tour_seen');
                            window.location.href = '/calculator';
                        }}
                        className="text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors flex items-center gap-1 cursor-pointer"
                    >
                        ❓ Help / Replay Tour
                    </button>
                    <div className="bg-surface border-2 border-foreground px-3 py-1 text-xs font-bold uppercase shadow-hard-sm">
                        System Online
                    </div>
                </div>
            </div>
        </header>
    );
}
