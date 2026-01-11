"use client";

import { motion } from "framer-motion";
import { ArrowRight, Terminal, TrendingUp, Cpu } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col gap-24 pb-20">
      {/* Hero Section */}
      <section className="flex flex-col justify-center min-h-[80vh] px-6 max-w-4xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-zinc-500 font-medium tracking-wider text-sm uppercase mb-4 block">
            Patrick Pan
          </span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-8 leading-tight">
            Commerce Student, <br />
            <span className="text-zinc-400">Venture Insight</span> & <span className="text-zinc-400">AI Innovation.</span>
          </h1>
          <p className="text-xl text-zinc-400 max-w-2xl mb-10 leading-relaxed">
            I bridge the gap between financial analysis and technological disruption.
            Focused on VC, AI consumer applications, and sustainable entrepreneurship.
          </p>
          <div className="flex gap-4">
            <Link href="/projects">
              <Button size="lg" className="rounded-full">
                View Work <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/about">
              <Button variant="outline" size="lg" className="rounded-full">
                About Me
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Focus Areas */}
      <section className="px-6 max-w-4xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: TrendingUp,
              title: "Venture Capital",
              desc: "Deep dives into consumer trends, IP monetization, and valuation models.",
            },
            {
              icon: Terminal,
              title: "AI & Content",
              desc: "Growing AI communities and analyzing real-world LLM use cases.",
            },
            {
              icon: Cpu,
              title: "Entrepreneurship",
              desc: "Building sustainable business models from coffee supply chains to tech apps.",
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="p-6 rounded-2xl bg-zinc-900/50 border border-white/5 hover:border-white/10 transition-colors"
            >
              <item.icon className="h-8 w-8 text-white mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">
                {item.title}
              </h3>
              <p className="text-zinc-400 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Selected Work Preview */}
      <section className="px-6 max-w-4xl mx-auto w-full">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl font-bold text-white">Selected Work</h2>
          <Link href="/projects" className="text-zinc-400 hover:text-white transition-colors">
            View all &rarr;
          </Link>
        </div>
        <div className="grid gap-8">
          {[
            {
              title: "Aurora Barista",
              category: "Startup / Tech",
              desc: "Founder of a specialty coffee startup integrating flavor mapping algorithms and sustainable sourcing.",
            },
            {
              title: "Douyin AI Channel",
              category: "Content / Growth",
              desc: "Built a 2k+ follower AI community in 30 days with 400k+ total views.",
            },
          ].map((project) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="group flex flex-col md:flex-row gap-6 p-6 rounded-2xl bg-zinc-900/30 border border-white/5 hover:border-white/20 transition-all cursor-pointer"
            >
              <div className="flex-1">
                <span className="text-xs font-medium text-zinc-500 uppercase tracking-widest mb-2 block">
                  {project.category}
                </span>
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-zinc-200">
                  {project.title}
                </h3>
                <p className="text-zinc-400">{project.desc}</p>
              </div>
              <div className="flex items-center">
                <div className="h-10 w-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  <ArrowRight className="h-4 w-4 text-white" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 max-w-4xl mx-auto w-full text-center py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
          Ready to build something extraordinary?
        </h2>
        <p className="text-zinc-400 mb-8 max-w-lg mx-auto">
          Always open to discussing new investment opportunities, product
          collaborations, or simply great coffee.
        </p>
        <Link href="/contact">
          <Button size="lg" className="rounded-full px-8">
            Get in Touch
          </Button>
        </Link>
      </section>
    </div>
  );
}
