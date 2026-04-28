"use client";

import React, { useState, useEffect } from "react";
import { Card } from "./ui/Card";
import { Input } from "./ui/Input";
import { Button } from "./ui/Button";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { Calculator, Info, Landmark } from "lucide-react";
import { useIsMounted } from "@/hooks/useIsMounted";

export const Loans = () => {
  const isMounted = useIsMounted();
  const [principal, setPrincipal] = useState(2500000);
  const [rate, setRate] = useState(8.5);
  const [tenure, setTenure] = useState(20);
  const [results, setResults] = useState({
    emi: 0,
    totalInterest: 0,
    totalPayment: 0,
  });

  useEffect(() => {
    const r = rate / (12 * 100);
    const n = tenure * 12;
    const emi = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalPayment = emi * n;
    const totalInterest = totalPayment - principal;

    setResults({
      emi: Math.round(emi),
      totalInterest: Math.round(totalInterest),
      totalPayment: Math.round(totalPayment),
    });
  }, [principal, rate, tenure]);

  const chartData = [
    { name: "Principal", value: principal, color: "#0a192f" },
    { name: "Total Interest", value: results.totalInterest, color: "#10b981" },
  ];

  const banks = [
    { name: "SBI", rate: "8.40% - 9.15%", tenure: "30 yrs", eligibility: "CIBIL > 750" },
    { name: "HDFC", rate: "8.50% - 9.40%", tenure: "30 yrs", eligibility: "CIBIL > 700" },
    { name: "ICICI", rate: "8.75% - 9.65%", tenure: "20 yrs", eligibility: "Income > ₹50k" },
    { name: "Axis", rate: "8.65% - 9.35%", tenure: "30 yrs", eligibility: "Stable Job" },
  ];

  return (
    <section id="loans" className="py-20 md:py-24 bg-white dark:bg-slate-900">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="mb-12 md:mb-16 text-center">
          <h2 className="mb-4 text-3xl md:text-5xl font-bold text-navy dark:text-white">
            Smart Loan Planning
          </h2>
          <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-400 text-sm md:text-base">
            Calculate your EMIs, compare top banks, and understand the impact of interest over time.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 mb-16">
          {/* Calculator Inputs */}
          <Card className="flex flex-col gap-6 p-6 md:p-8">
            <div className="flex items-center gap-2 mb-2">
              <Calculator className="w-5 h-5 text-emerald" />
              <h3 className="text-xl font-bold text-navy dark:text-white">EMI Calculator</h3>
            </div>
            
            <Input 
              label="Loan Amount (₹)" 
              type="number" 
              value={principal} 
              onChange={(e) => setPrincipal(Number(e.target.value))} 
            />
            <div className="grid grid-cols-2 gap-4">
              <Input 
                label="Interest Rate (%)" 
                type="number" 
                step="0.1"
                value={rate} 
                onChange={(e) => setRate(Number(e.target.value))} 
              />
              <Input 
                label="Tenure (Years)" 
                type="number" 
                value={tenure} 
                onChange={(e) => setTenure(Number(e.target.value))} 
              />
            </div>

            <div className="mt-4 md:mt-6 p-6 rounded-2xl bg-slate-50 dark:bg-slate-900/50">
              <div className="flex justify-between items-center mb-4 gap-2">
                <span className="text-xs md:text-sm text-slate-500 uppercase tracking-wider">Monthly EMI</span>
                <span className="text-2xl md:text-3xl font-bold text-navy dark:text-white">
                  {isMounted ? `₹${results.emi.toLocaleString()}` : '---'}
                </span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Total Interest</span>
                  <span className="font-semibold text-emerald">
                    {isMounted ? `₹${results.totalInterest.toLocaleString()}` : '---'}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Total Payment</span>
                  <span className="font-semibold text-navy dark:text-white">
                    {isMounted ? `₹${results.totalPayment.toLocaleString()}` : '---'}
                  </span>
                </div>
              </div>
            </div>
          </Card>

          {/* Visualization */}
          <Card className="flex flex-col items-center justify-center p-6 md:p-8">
            <h3 className="text-lg md:text-xl font-bold text-navy dark:text-white mb-6 md:mb-8">Payment Breakdown</h3>
            <div className="w-full h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex gap-8 mt-4">
              {chartData.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-xs text-slate-500 uppercase tracking-tighter font-semibold">{item.name}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Bank Comparison */}
        <div className="mt-16">
          <div className="flex items-center gap-2 mb-6">
            <Landmark className="w-5 h-5 text-emerald" />
            <h3 className="text-xl font-bold text-navy dark:text-white">Top Lending Partners</h3>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-slate-100 dark:border-slate-800">
            <table className="w-full text-left">
              <thead className="bg-slate-50 dark:bg-slate-900/50">
                <tr>
                  <th className="px-6 py-4 text-sm font-bold text-navy dark:text-white">Bank Name</th>
                  <th className="px-6 py-4 text-sm font-bold text-navy dark:text-white">Interest Rate</th>
                  <th className="px-6 py-4 text-sm font-bold text-navy dark:text-white">Max Tenure</th>
                  <th className="px-6 py-4 text-sm font-bold text-navy dark:text-white">Eligibility</th>
                  <th className="px-6 py-4 text-sm font-bold text-navy dark:text-white">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {banks.map((bank) => (
                  <tr key={bank.name} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="px-6 py-4 font-bold text-navy dark:text-white">{bank.name}</td>
                    <td className="px-6 py-4 text-emerald font-semibold">{bank.rate}</td>
                    <td className="px-6 py-4 text-slate-600 dark:text-slate-300">{bank.tenure}</td>
                    <td className="px-6 py-4 text-slate-500 text-sm">{bank.eligibility}</td>
                    <td className="px-6 py-4">
                      <Button variant="ghost" size="sm">Check Offer</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex items-start gap-2 p-4 bg-emerald/5 rounded-xl border border-emerald/10">
            <Info className="w-4 h-4 text-emerald mt-0.5" />
            <p className="text-xs text-slate-500 leading-relaxed">
              * Rates are indicative and subject to change based on Credit Score, Income, and property type. 
              Middle-income families may be eligible for PMAY subsidies reducing the effective interest rate.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
