"use client";

import React from "react";
import { Card } from "./ui/Card";
import { CheckCircle2, ChevronRight } from "lucide-react";

const steps = [
  {
    title: "Budget Planning",
    desc: "Initial assessment of ₹20L plot purchase including registration and hidden costs.",
    details: "Allocating 70% for plot cost, 10% for registry, 5% for legal, and 15% contingency.",
  },
  {
    title: "Property Search",
    desc: "Finding residential plots in developing corridors with high appreciation potential.",
    details: "Focusing on DTCP approved layouts near upcoming infrastructure projects.",
  },
  {
    title: "Legal Verification",
    desc: "Ensuring clear title deeds and 30-year mother deed verification.",
    details: "Obtaining EC (Encumbrance Certificate) and verifying zone classification.",
  },
  {
    title: "Sale Agreement",
    desc: "Drafting the initial agreement with token advance payment terms.",
    details: "Setting a 90-day window for final registration and loan processing.",
  },
  {
    title: "Loan Processing",
    desc: "Applying for land-cum-construction loan with optimal interest rates.",
    details: "Submitting property documents to leading banks for technical clearance.",
  },
  {
    title: "Registration",
    desc: "Final payment and execution of sale deed at the Sub-Registrar office.",
    details: "Paying stamp duty and registration fees based on the latest guideline values.",
  },
];

export const LandBuying = () => {
  return (
    <section id="land-buying" className="py-20 md:py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="mb-12 md:mb-16 text-center">
          <h2 className="mb-4 text-3xl md:text-5xl font-bold text-navy dark:text-white">
            Buying Land: A Step-by-Step Case Study
          </h2>
          <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-400 text-sm md:text-base">
            Follow the journey of purchasing a ₹20L residential plot, from budgeting to final registration.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {steps.map((step, idx) => (
            <Card key={idx} className="relative group overflow-hidden border-none bg-white dark:bg-slate-800 shadow-xl hover:shadow-2xl transition-all duration-300 p-6 md:p-8">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full bg-emerald/10 text-emerald">
                  <span className="font-bold">{idx + 1}</span>
                </div>
                <div>
                  <h3 className="mb-2 text-lg md:text-xl font-bold text-navy dark:text-white group-hover:text-emerald transition-colors">
                    {step.title}
                  </h3>
                  <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">
                    {step.desc}
                  </p>
                  
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-700">
                    <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">Insight</p>
                    <p className="text-sm text-slate-600 dark:text-slate-300 italic">
                      "{step.details}"
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Decorative Arrow */}
              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 z-20 opacity-20 group-hover:opacity-100 group-hover:translate-x-2 transition-all">
                  <ChevronRight className="w-8 h-8 text-navy dark:text-white" />
                </div>
              )}
            </Card>
          ))}
        </div>
        
        <div className="mt-12 md:mt-16 p-6 md:p-8 rounded-3xl bg-navy text-white text-center">
          <CheckCircle2 className="w-10 h-10 md:w-12 md:h-12 mx-auto mb-6 text-emerald" />
          <h3 className="text-xl md:text-2xl font-bold mb-4">Case Study Summary</h3>
          <p className="max-w-3xl mx-auto text-sm md:text-base text-slate-300 leading-relaxed">
            Purchasing land is more than just the plot price. In this ₹20L scenario, the total investment 
            reached ₹23.5L after accounting for registration (7%), legal fees (2%), and basic boundary wall setup. 
            Understanding these hidden costs is key to smart financial planning.
          </p>
        </div>
      </div>
    </section>
  );
};
