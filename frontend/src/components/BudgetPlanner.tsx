"use client";

import React, { useState, useEffect } from "react";
import { Card } from "./ui/Card";
import { Input } from "./ui/Input";
import { Button } from "./ui/Button";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { Wallet, MapPin, Users, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import { useIsMounted } from "@/hooks/useIsMounted";

const statesData = [
  { name: "Delhi", maleRate: 6, femaleRate: 4, regFee: 1 },
  { name: "Maharashtra", maleRate: 6, femaleRate: 5, regFee: 1 },
  { name: "Karnataka", maleRate: 5, femaleRate: 5, regFee: 0.6 },
  { name: "Tamil Nadu", maleRate: 7, femaleRate: 7, regFee: 4 },
  { name: "Uttar Pradesh", maleRate: 7, femaleRate: 6, regFee: 1 },
];

export const BudgetPlanner = () => {
  const isMounted = useIsMounted();
  const [plotPrice, setPlotPrice] = useState(2000000); // 20L
  const [selectedState, setSelectedState] = useState(statesData[0]);
  const [gender, setGender] = useState("male");
  const [breakdown, setBreakdown] = useState<any[]>([]);
  const [totalBudget, setTotalBudget] = useState(0);

  useEffect(() => {
    const stampRate = gender === "male" ? selectedState.maleRate : selectedState.femaleRate;
    const registryCost = (plotPrice * (stampRate + selectedState.regFee)) / 100;
    const legalFees = plotPrice * 0.05; // 5% as per PRD logic
    const contingency = plotPrice * 0.15; // 15% as per PRD logic

    const data = [
      { name: "Plot Cost", value: plotPrice, color: "#0a192f" },
      { name: "Registry & Stamp Duty", value: registryCost, color: "#10b981" },
      { name: "Legal Verification", value: legalFees, color: "#d4af37" },
      { name: "Contingency Fund", value: contingency, color: "#64748b" },
    ];

    setBreakdown(data);
    setTotalBudget(plotPrice + registryCost + legalFees + contingency);
  }, [plotPrice, selectedState, gender]);

  return (
    <section id="budget-planner" className="py-20 md:py-24">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="mb-12 md:mb-16 text-center">
          <h2 className="mb-4 text-3xl md:text-5xl font-bold text-navy dark:text-white">
            Dynamic Budget Planner
          </h2>
          <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-400 text-sm md:text-base">
            Get a personalized financial assessment for your property purchase based on state-specific taxes and gender-based variations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {/* Controls */}
          <Card className="space-y-6 md:space-y-8 p-6 md:p-8">
            <div className="flex items-center gap-2 mb-2">
              <Wallet className="w-5 h-5 text-emerald" />
              <h3 className="text-xl font-bold text-navy dark:text-white">Configure Your Purchase</h3>
            </div>

            <Input 
              label="Plot Price (₹)" 
              type="number" 
              value={plotPrice} 
              onChange={(e) => setPlotPrice(Number(e.target.value))} 
            />

            <div className="space-y-4">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
                <MapPin className="w-4 h-4" /> Select State
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {statesData.map((state) => (
                  <button
                    key={state.name}
                    onClick={() => setSelectedState(state)}
                    className={cn(
                      "px-3 py-2 text-sm rounded-lg border transition-all",
                      selectedState.name === state.name
                        ? "bg-navy text-white border-navy"
                        : "border-slate-200 hover:border-navy"
                    )}
                  >
                    {state.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
                <Users className="w-4 h-4" /> Buyer Gender
              </label>
              <div className="flex gap-4">
                {["male", "female"].map((g) => (
                  <button
                    key={g}
                    onClick={() => setGender(g)}
                    className={cn(
                      "flex-1 px-4 py-3 rounded-xl border capitalize font-semibold transition-all",
                      gender === g
                        ? "bg-emerald text-white border-emerald shadow-md"
                        : "border-slate-200 text-slate-500 hover:border-emerald"
                    )}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
              <div className="flex justify-between items-center gap-4">
                <span className="text-sm md:text-base text-slate-500 font-medium">Total Estimated Budget</span>
                <span className="text-xl md:text-3xl font-bold text-navy dark:text-white">
                  {isMounted ? `₹${totalBudget.toLocaleString()}` : '---'}
                </span>
              </div>
              <p className="text-[10px] md:text-xs text-slate-400 mt-2 italic">
                * Based on {gender} buyer rates in {selectedState.name}.
              </p>
            </div>
          </Card>

          {/* Visualization */}
          <Card className="flex flex-col items-center justify-center min-h-[350px] md:min-h-[400px] p-6 md:p-8">
            <h3 className="text-lg md:text-xl font-bold text-navy dark:text-white mb-6 md:mb-8">Budget Breakdown</h3>
            <div className="w-full h-64 md:h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={breakdown}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {breakdown.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value: number) => [`₹${value.toLocaleString()}`, "Amount"]}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '12px' }}/>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        <div className="mt-8 md:mt-12 p-5 md:p-6 rounded-2xl bg-navy/5 border border-navy/10 flex items-start gap-4">
          <Info className="w-5 h-5 text-navy mt-1 flex-shrink-0" />
          <div className="text-xs md:text-sm text-slate-600 leading-relaxed">
            <span className="font-bold text-navy">Insight:</span> The allocation follows a safe planning model: 
            <span className="font-semibold text-navy"> 70% for Plot</span>, 
            <span className="font-semibold text-emerald"> {selectedState.maleRate + selectedState.regFee}% for Registry</span> (for {gender}), 
            <span className="font-semibold text-gold"> 5% for Legal</span>, and 
            <span className="font-semibold text-slate-500"> 15% for Contingency</span>. 
            In {selectedState.name}, female buyers save approximately {selectedState.maleRate - selectedState.femaleRate}% in stamp duty.
          </div>
        </div>
      </div>
    </section>
  );
};
