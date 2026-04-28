"use client";

import React, { useState } from "react";
import { Card } from "./ui/Card";
import { Input } from "./ui/Input";
import { ShieldCheck, Info, UserCheck } from "lucide-react";

const schemes = [
  {
    name: "PMAY - EWS",
    limit: 300000,
    subsidy: "₹2.67 Lakh",
    desc: "For families with annual income up to ₹3L. Focus on affordable housing.",
  },
  {
    name: "PMAY - LIG",
    limit: 600000,
    subsidy: "₹2.67 Lakh",
    desc: "For families with annual income between ₹3L and ₹6L.",
  },
  {
    name: "CLSS MIG-I",
    limit: 1200000,
    subsidy: "₹2.35 Lakh",
    desc: "Credit Linked Subsidy Scheme for Middle Income Group I.",
  },
  {
    name: "CLSS MIG-II",
    limit: 1800000,
    subsidy: "₹2.30 Lakh",
    desc: "Credit Linked Subsidy Scheme for Middle Income Group II.",
  },
];

export const GovSchemes = () => {
  const [income, setIncome] = useState(450000);

  const eligibleSchemes = schemes.filter((s) => income <= s.limit);

  return (
    <section id="schemes" className="py-20 md:py-24">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="mb-12 md:mb-16 text-center">
          <h2 className="mb-4 text-3xl md:text-5xl font-bold text-navy dark:text-white">
            Government Schemes & Subsidies
          </h2>
          <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-400 text-sm md:text-base">
            Check your eligibility for PMAY and other housing subsidy programs based on your annual household income.
          </p>
        </div>

        <div className="max-w-xl mx-auto mb-16">
          <Card className="border-2 border-emerald/20">
            <div className="flex items-center gap-2 mb-6">
              <UserCheck className="w-5 h-5 text-emerald" />
              <h3 className="text-xl font-bold text-navy dark:text-white">Eligibility Checker</h3>
            </div>
            <Input 
              label="Annual Household Income (₹)" 
              type="number" 
              value={income} 
              onChange={(e) => setIncome(Number(e.target.value))} 
              placeholder="e.g. 500000"
            />
            <p className="mt-4 text-sm text-slate-500 italic">
              * Income includes total annual earnings of all family members.
            </p>
          </Card>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {schemes.map((scheme) => {
            const isEligible = income <= scheme.limit;
            return (
              <Card 
                key={scheme.name} 
                className={cn(
                  "flex flex-col border-2 transition-all duration-500 p-6 md:p-8",
                  isEligible 
                    ? "border-emerald/30 bg-emerald/5 sm:scale-105 shadow-lg" 
                    : "border-slate-100 opacity-50 grayscale"
                )}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className={cn(
                    "p-2 rounded-lg",
                    isEligible ? "bg-emerald text-white" : "bg-slate-200 text-slate-400"
                  )}>
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  {isEligible && (
                    <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 bg-emerald text-white rounded">
                      Eligible
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-bold text-navy dark:text-white mb-2">{scheme.name}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 flex-grow">
                  {scheme.desc}
                </p>
                <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
                  <p className="text-xs text-slate-400 uppercase font-bold mb-1">Max Subsidy</p>
                  <p className="text-xl font-bold text-emerald">{scheme.subsidy}</p>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="mt-12 p-6 rounded-2xl bg-slate-50 dark:bg-slate-900/50 flex items-start gap-4">
          <Info className="w-5 h-5 text-navy dark:text-white mt-1 flex-shrink-0" />
          <div className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            <p className="font-bold text-navy dark:text-white mb-1">Important Note:</p>
            The Credit Linked Subsidy Scheme (CLSS) is currently under review by some states. 
            We recommend verifying with your bank or the official PMAY portal for the most up-to-date information 
            regarding application deadlines and state-specific variations.
          </div>
        </div>
      </div>
    </section>
  );
};

// Import cn helper since it's used
import { cn } from "@/lib/utils";
