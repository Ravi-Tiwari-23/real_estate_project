import { Hero } from "@/components/Hero";
import { LandBuying } from "@/components/LandBuying";
import { BudgetPlanner } from "@/components/BudgetPlanner";
import { Loans } from "@/components/Loans";
import { RentalIncome } from "@/components/RentalIncome";
import { GovSchemes } from "@/components/GovSchemes";
import { AppreciationRisk } from "@/components/AppreciationRisk";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function Home() {
  return (
    <main className="min-h-screen">
      <nav className="fixed top-0 left-0 right-0 z-50 glass h-16 flex items-center justify-between px-4 md:px-12 border-b border-slate-200/50 dark:border-slate-800/50">
        <div className="text-xl font-bold text-navy dark:text-white flex items-center gap-2">
          <div className="w-8 h-8 bg-navy dark:bg-emerald rounded-lg" />
          <span className="hidden sm:inline">RealPlan</span>
        </div>
        <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
          <a href="#land-buying" className="hover:text-navy dark:hover:text-white transition-colors">Land Buying</a>
          <a href="#budget-planner" className="hover:text-navy dark:hover:text-white transition-colors">Budget</a>
          <a href="#loans" className="hover:text-navy dark:hover:text-white transition-colors">Loans</a>
          <a href="#rental" className="hover:text-navy dark:hover:text-white transition-colors">Rental ROI</a>
          <a href="#schemes" className="hover:text-navy dark:hover:text-white transition-colors">Govt Schemes</a>
          <a href="#analysis" className="hover:text-navy dark:hover:text-white transition-colors">Analysis</a>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
          <ThemeToggle />
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-slate-200 dark:bg-slate-800" />
        </div>
      </nav>
      
      <Hero />
      <LandBuying />
      <BudgetPlanner />
      <Loans />
      <RentalIncome />
      <GovSchemes />
      <AppreciationRisk />
      
      <footer className="py-12 border-t border-slate-100 dark:border-slate-800 text-center">
        <div className="container px-6 mx-auto">
          <div className="text-xl font-bold text-navy dark:text-white flex items-center justify-center gap-2 mb-6">
            <div className="w-6 h-6 bg-navy dark:bg-white rounded" />
            <span>RealPlan</span>
          </div>
          <p className="text-sm text-slate-500 mb-8 max-w-lg mx-auto">
            Simplifying real estate decisions for first-time buyers and families. 
            Financial tools and market insights all in one place.
          </p>
          <div className="flex justify-center gap-8 text-xs font-bold text-slate-400 uppercase tracking-widest">
            <a href="#" className="hover:text-navy dark:hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-navy dark:hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-navy dark:hover:text-white transition-colors">Contact</a>
          </div>
          <p className="mt-12 text-[10px] text-slate-400">
            © 2026 Real Estate Financial Planner. For educational purposes only.
          </p>
        </div>
      </footer>
    </main>
  );
}
