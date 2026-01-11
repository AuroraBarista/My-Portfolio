"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Download } from "lucide-react";

export default function About() {
    return (
        <div className="max-w-3xl mx-auto px-6 pb-20">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <h1 className="text-4xl font-bold text-white mb-8">About Me</h1>

                <div className="prose prose-invert max-w-none mb-12">
                    <p className="text-xl text-zinc-400 leading-relaxed mb-6">
                        I am a student at the University of Virginia's McIntire School of Commerce,
                        driven by a curiosity for how technology reshapes consumer behavior.
                        My background spans Venture Capital analysis, AI content creation, and
                        hands-on entrepreneurship.
                    </p>
                    <p className="text-zinc-400 leading-relaxed mb-6">
                        From analyzing "Kidult" consumption trends at InCapital to building a
                        proprietary coffee flavor algorithm for Aurora Barista, I thrive in
                        environments that demand both analytical rigor and creative execution.
                    </p>
                </div>

                <div className="space-y-12 mb-12">
                    <section>
                        <h2 className="text-2xl font-semibold text-white mb-6">Experience</h2>
                        <div className="space-y-8">
                            {[
                                {
                                    role: "AI App Content Creator",
                                    company: "Douyin (TikTok China)",
                                    period: "Nov 2025 - Present",
                                    desc: "Built a vertical AI media channel achieving 2,000+ followers and 400k+ views in 30 days. Selected for Official Creator Program.",
                                },
                                {
                                    role: "Venture Analyst Intern",
                                    company: "InCapital",
                                    period: "Jun 2025 - Aug 2025",
                                    desc: "Conducted deep dives into IP monetization (Pop Mart) and consumer trends. Authored investment reports evaluating SSSG trajectories and valuations.",
                                },
                                {
                                    role: "Finance Camp Member",
                                    company: "CITIC Securities",
                                    period: "Jul 2024 - Aug 2024",
                                    desc: "Ranked top 3 of 100 applicants. Delivered comprehensive valuation analysis and corporate governance reviews for listed companies.",
                                },
                            ].map((job) => (
                                <div key={job.role} className="border-l-2 border-zinc-800 pl-6 relative">
                                    <div className="absolute w-3 h-3 bg-zinc-800 rounded-full -left-[7px] top-1.5" />
                                    <h3 className="text-lg font-medium text-white">{job.role}</h3>
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="text-zinc-500">{job.company}</span>
                                        <span className="text-xs text-zinc-600 font-mono">{job.period}</span>
                                    </div>
                                    <p className="text-zinc-400 text-sm">{job.desc}</p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold text-white mb-6">Education</h2>
                        <div className="space-y-8">
                            <div className="border-l-2 border-zinc-800 pl-6 relative">
                                <div className="absolute w-3 h-3 bg-zinc-800 rounded-full -left-[7px] top-1.5" />
                                <h3 className="text-lg font-medium text-white">University of Virginia</h3>
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-zinc-500">B.S. in Commerce</span>
                                    <span className="text-xs text-zinc-600 font-mono">Expected May 2028</span>
                                </div>
                                <p className="text-zinc-400 text-sm">GPA: 3.71 / 4.00 | SAT: 1530</p>
                            </div>
                        </div>
                    </section>
                </div>

                <Button className="gap-2">
                    <Download className="h-4 w-4" /> Download Resume
                </Button>
            </motion.div>
        </div>
    );
}
