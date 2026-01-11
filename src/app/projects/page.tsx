"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const projects = [
    {
        title: "Aurora Barista",
        category: "Startup / Tech",
        period: "2023 - Present",
        desc: "A specialty coffee venture integrating a proprietary flavor mapping algorithm (400+ tags) into a custom mobile app for personalized coffee discovery.",
        tags: ["Flutter", "Algorithms", "Product Design"],
        link: "#",
    },
    {
        title: "Douyin AI Channel",
        category: "Content / Growth",
        period: "2025",
        desc: "Built a student-focused AI media channel from scratch, achieving 2,000+ followers and 400k+ views in 30 days.",
        tags: ["Social Media", "AI Education", "Growth Hacking"],
        link: "#",
    },
    {
        title: "Pop Mart Strategic Review",
        category: "Investment Research",
        period: "2025",
        desc: "Authored a 31-page report on IP monetization and 'Kidult' trends, benchmarking against global peers like Sanrio and Mattel.",
        tags: ["Equity Research", "Consumer Tech", "Valuation"],
        link: "#",
    },
];

export default function Projects() {
    return (
        <div className="max-w-4xl mx-auto px-6 pb-20">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <h1 className="text-4xl font-bold text-white mb-2">Projects</h1>
                <p className="text-zinc-400 mb-12">
                    A collection of my technical builds and investment research.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {projects.map((project, i) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 + 0.2 }}
                            className="group flex flex-col p-6 rounded-2xl bg-zinc-900/50 border border-white/5 hover:border-white/20 transition-all h-full"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <span className="text-xs font-medium text-zinc-500 uppercase tracking-widest bg-zinc-900 px-2 py-1 rounded-md border border-white/5">
                                    {project.category}
                                </span>
                                <Link href={project.link} target="_blank">
                                    <ArrowUpRight className="h-5 w-5 text-zinc-500 hover:text-white transition-colors" />
                                </Link>
                            </div>

                            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-zinc-200">
                                {project.title}
                            </h3>
                            <p className="text-zinc-400 text-sm mb-6 flex-1">
                                {project.desc}
                            </p>

                            <div className="flex flex-wrap gap-2 mt-auto">
                                {project.tags.map(tag => (
                                    <span key={tag} className="text-xs text-zinc-500">
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
}
