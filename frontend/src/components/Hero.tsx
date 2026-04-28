"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "./ui/Button";
import { Building2, TrendingUp, ShieldCheck } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-navy/10 rounded-full blur-[120px]" />
      </div>

      <div className="container relative z-10 px-6 mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-xs md:text-sm font-semibold tracking-wider text-emerald uppercase bg-emerald/10 rounded-full">
            The Future of Real Estate Planning
          </span>
          <h1 className="mb-6 text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-navy dark:text-white leading-[1.1]">
            Real Estate in <br />
            <span className="gradient-text">Personal Finance Planning</span>
          </h1>
          <p className="max-w-2xl mx-auto mb-10 text-base md:text-lg text-slate-600 dark:text-slate-400 px-4">
            Empowering middle-income families and first-time buyers with data-driven insights, 
            loan planning tools, and government scheme guidance.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="w-full sm:w-auto">
              Explore Tools
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              Start Planning
            </Button>
          </div>
        </motion.div>

        {/* Feature Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24"
        >
          {[
            { icon: Building2, title: "Land Buying", desc: "Step-by-step guidance for plot acquisition." },
            { icon: ShieldCheck, title: "Govt Schemes", desc: "PMAY and EWS eligibility simplified." },
            { icon: TrendingUp, title: "Appreciation", desc: "Analyze historical trends and risk factors." },
          ].map((feature, idx) => (
            <div key={idx} className="flex flex-col items-center p-6 glass rounded-2xl">
              <div className="p-3 mb-4 rounded-xl bg-navy/5 dark:bg-white/5">
                <feature.icon className="w-6 h-6 text-navy dark:text-white" />
              </div>
              <h3 className="mb-2 font-bold text-navy dark:text-white">{feature.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">{feature.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
