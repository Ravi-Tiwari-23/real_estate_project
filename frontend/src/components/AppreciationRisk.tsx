"use client";

import React, { useState } from "react";
import { Card } from "./ui/Card";
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area 
} from "recharts";
import { TrendingUp, AlertTriangle, MapPin, Activity } from "lucide-react";
import { cn } from "@/lib/utils";

const data = [
  { year: "2019", price: 1200 },
  { year: "2020", price: 1350 },
  { year: "2021", price: 1600 },
  { year: "2022", price: 2100 },
  { year: "2023", price: 2450 },
  { year: "2024", price: 2900 },
];

export const AppreciationRisk = () => {
  const [locationScore, setLocationScore] = useState(7);
  const [demandScore, setDemandScore] = useState(8);

  const calculateRisk = () => {
    const total = (locationScore + demandScore) / 2;
    if (total >= 8) return { level: "Low", color: "text-emerald", bg: "bg-emerald/10" };
    if (total >= 5) return { level: "Medium", color: "text-amber-500", bg: "bg-amber-500/10" };
    return { level: "High", color: "text-red-500", bg: "bg-red-500/10" };
  };

  const risk = calculateRisk();

  return (
    <section id="analysis" className="py-20 md:py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="mb-12 md:mb-16 text-center">
          <h2 className="mb-4 text-3xl md:text-5xl font-bold text-navy dark:text-white">
            Appreciation & Risk Analysis
          </h2>
          <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-400 text-sm md:text-base">
            Visualize historical land price trends and evaluate investment risks based on market factors.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {/* Appreciation Chart */}
          <Card className="flex flex-col p-6 md:p-8">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-emerald" />
                <h3 className="text-lg md:text-xl font-bold text-navy dark:text-white">Price Trend (per sq.ft)</h3>
              </div>
              <span className="text-[10px] md:text-xs font-bold text-emerald bg-emerald/10 px-2 py-1 rounded">
                +141.6% (5 yrs)
              </span>
            </div>
            
            <div className="w-full h-64 md:h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1)" }}
                    formatter={(value: number) => [`₹${value}`, "Price"]}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="price" 
                    stroke="#10b981" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorPrice)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            
            <div className="mt-8 grid grid-cols-3 gap-3 md:gap-4">
              {[
                { label: "Infrastructure", val: "High" },
                { label: "Connectivity", val: "A+" },
                { label: "Zone", val: "R1" },
              ].map((stat) => (
                <div key={stat.label} className="text-center p-2 md:p-3 rounded-xl bg-slate-50 dark:bg-slate-900/50">
                  <p className="text-[9px] md:text-[10px] uppercase font-bold text-slate-400 mb-1">{stat.label}</p>
                  <p className="text-sm md:text-base font-bold text-navy dark:text-white">{stat.val}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Risk Calculator */}
          <Card className="flex flex-col p-6 md:p-8">
            <div className="flex items-center gap-2 mb-8">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              <h3 className="text-lg md:text-xl font-bold text-navy dark:text-white">Risk Evaluator</h3>
            </div>

            <div className="space-y-6 md:space-y-8 flex-grow">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-slate-400" />
                    <span className="text-sm font-medium">Location Rating</span>
                  </div>
                  <span className="text-sm font-bold text-navy dark:text-white">{locationScore}/10</span>
                </div>
                <input 
                  type="range" min="1" max="10" 
                  value={locationScore} 
                  onChange={(e) => setLocationScore(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-navy"
                />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-slate-400" />
                    <span className="text-sm font-medium">Market Demand</span>
                  </div>
                  <span className="text-sm font-bold text-navy dark:text-white">{demandScore}/10</span>
                </div>
                <input 
                  type="range" min="1" max="10" 
                  value={demandScore} 
                  onChange={(e) => setDemandScore(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-navy"
                />
              </div>

              <div className={cn(
                "mt-8 md:mt-12 p-6 md:p-8 rounded-2xl md:rounded-3xl text-center transition-all duration-500",
                risk.bg
              )}>
                <p className="text-[10px] md:text-sm font-bold uppercase tracking-widest text-slate-500 mb-2">Overall Risk Level</p>
                <h4 className={cn("text-3xl md:text-5xl font-black", risk.color)}>{risk.level}</h4>
                <p className="mt-4 text-xs md:text-sm text-slate-600 dark:text-slate-400">
                  {risk.level === "Low" && "Excellent investment potential with high safety margin."}
                  {risk.level === "Medium" && "Balanced investment. Requires thorough legal check."}
                  {risk.level === "High" && "Speculative. High volatility and potential liquidity issues."}
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};
