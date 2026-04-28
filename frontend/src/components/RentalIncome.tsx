"use client";

import React, { useState } from "react";
import { Card } from "./ui/Card";
import { Button } from "./ui/Button";
import { Input } from "./ui/Input";
import { Building, Store, Key, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { useIsMounted } from "@/hooks/useIsMounted";

const propertyTypes = [
  { id: "private", name: "Private Property", icon: Building, baseYield: 3 },
  { id: "commercial", name: "Commercial", icon: Store, baseYield: 7 },
  { id: "leasing", name: "Leasing", icon: Key, baseYield: 9 },
];

export const RentalIncome = () => {
  const isMounted = useIsMounted();
  const [activeTab, setActiveTab] = useState("private");
  const [value, setValue] = useState(10000000); // 1Cr default
  const [monthlyRent, setMonthlyRent] = useState(25000);

  const currentType = propertyTypes.find((t) => t.id === activeTab) || propertyTypes[0];
  
  // Calculate ROI based on monthly rent and property value
  const annualRent = monthlyRent * 12;
  const roi = value > 0 ? ((annualRent / value) * 100).toFixed(2) : "0.00";

  return (
    <section id="rental" className="py-20 md:py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="mb-12 md:mb-16 text-center">
          <h2 className="mb-4 text-3xl md:text-5xl font-bold text-navy dark:text-white">
            Rental Yield Analysis
          </h2>
          <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-400 text-sm md:text-base">
            Compare rental income potential across different asset classes and maximize your ROI.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-10 md:mb-12">
          {propertyTypes.map((type) => (
            <button
              key={type.id}
              onClick={() => setActiveTab(type.id)}
              className={cn(
                "flex items-center gap-2 px-4 md:px-6 py-2.5 md:py-3 rounded-xl md:rounded-2xl transition-all duration-300 font-semibold text-sm md:text-base",
                activeTab === type.id
                  ? "bg-navy text-white shadow-lg scale-105"
                  : "bg-white dark:bg-slate-800 text-slate-500 hover:text-navy dark:hover:text-white"
              )}
            >
              <type.icon className="w-4 h-4 md:w-5 md:h-5" />
              {type.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="space-y-6 md:space-y-8">
            <h3 className="text-xl md:text-2xl font-bold text-navy dark:text-white">
              Estimated Returns for <span className="text-emerald">{currentType.name}</span>
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input 
                label="Property Value (₹)" 
                type="number" 
                value={value} 
                onChange={(e) => setValue(Number(e.target.value))} 
              />
              <Input 
                label="Expected Monthly Rent (₹)" 
                type="number" 
                value={monthlyRent} 
                onChange={(e) => setMonthlyRent(Number(e.target.value))} 
              />
            </div>

            <div className="grid grid-cols-2 gap-4 md:gap-6">
              <div className="p-4 md:p-6 rounded-2xl bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700">
                <p className="text-[10px] md:text-xs font-bold text-slate-400 uppercase mb-1 tracking-widest">Annual Rent</p>
                <p className="text-xl md:text-2xl font-bold text-navy dark:text-white">
                  {isMounted ? `₹${Math.round(annualRent).toLocaleString()}` : '---'}
                </p>
              </div>
              <div className="p-4 md:p-6 rounded-2xl bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700">
                <p className="text-[10px] md:text-xs font-bold text-slate-400 uppercase mb-1 tracking-widest">Calculated ROI</p>
                <p className="text-xl md:text-2xl font-bold text-emerald">{roi}%</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <Card className="bg-navy text-white p-8 overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <TrendingUp className="w-48 h-48" />
              </div>
              <div className="relative z-10">
                <h4 className="text-xl font-bold mb-6">Market Insight</h4>
                <div className="space-y-6">
                  {[
                    "Demand in 2-Tier cities is rising by 15% YoY.",
                    "Commercial spaces in IT hubs offer up to 9% yields.",
                    "Co-living models are outperforming traditional rentals.",
                  ].map((insight, idx) => (
                    <div key={idx} className="flex gap-4">
                      <div className="w-6 h-6 flex-shrink-0 flex items-center justify-center rounded-full bg-emerald text-navy">
                        <TrendingUp className="w-3 h-3" />
                      </div>
                      <p className="text-sm text-slate-300">{insight}</p>
                    </div>
                  ))}
                </div>
                <Button variant="secondary" className="mt-12 w-full">
                  Detailed Investment Report
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
