"use client";

import { motion } from "framer-motion";
import { Mail, Linkedin, Twitter, MapPin, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function Contact() {
    return (
        <div className="max-w-3xl mx-auto px-6 pb-20 pt-10">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col md:flex-row gap-12"
            >
                <div className="flex-1">
                    <h1 className="text-4xl font-bold text-white mb-6">Get in Touch</h1>
                    <p className="text-xl text-zinc-400 mb-8 leading-relaxed">
                        I'm currently looking for new opportunities in VC Analysis or Product Management.
                        If you have a project or a role in mind, I'd love to hear from you.
                    </p>

                    <div className="space-y-6">
                        <div className="flex items-center gap-4 text-zinc-300">
                            <div className="h-10 w-10 rounded-full bg-zinc-900 flex items-center justify-center border border-white/5">
                                <Mail className="h-5 w-5" />
                            </div>
                            <a href="mailto:cvk9dt@virginia.edu" className="hover:text-white transition-colors">cvk9dt@virginia.edu</a>
                        </div>
                        <div className="flex items-center gap-4 text-zinc-300">
                            <div className="h-10 w-10 rounded-full bg-zinc-900 flex items-center justify-center border border-white/5">
                                <MapPin className="h-5 w-5" />
                            </div>
                            <span>Charlottesville, VA</span>
                        </div>
                    </div>
                </div>

                <div className="flex-1 bg-zinc-900/30 p-8 rounded-2xl border border-white/5">
                    <h3 className="text-xl font-semibold text-white mb-6">Connect</h3>
                    <div className="space-y-4">
                        <Link
                            href="https://linkedin.com"
                            target="_blank"
                            className="flex items-center justify-between p-4 rounded-xl bg-zinc-900 border border-white/5 hover:bg-zinc-800 transition-colors group"
                        >
                            <span className="flex items-center gap-3 text-zinc-300 group-hover:text-white">
                                <Linkedin className="h-5 w-5" />
                                LinkedIn
                            </span>
                            <ArrowUpRight className="h-4 w-4 text-zinc-500 group-hover:text-white" />
                        </Link>
                        <Link
                            href="https://twitter.com"
                            target="_blank"
                            className="flex items-center justify-between p-4 rounded-xl bg-zinc-900 border border-white/5 hover:bg-zinc-800 transition-colors group"
                        >
                            <span className="flex items-center gap-3 text-zinc-300 group-hover:text-white">
                                <Twitter className="h-5 w-5" />
                                Twitter / X
                            </span>
                            <ArrowUpRight className="h-4 w-4 text-zinc-500 group-hover:text-white" />
                        </Link>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}

