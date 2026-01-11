export function Footer() {
    return (
        <footer className="border-t border-white/5 bg-black mt-20">
            <div className="max-w-4xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-center gap-6">
                <p className="text-zinc-500 text-sm">
                    © {new Date().getFullYear()} Patrick P. All rights reserved.
                </p>
                <div className="flex items-center gap-6">
                    <a
                        href="https://twitter.com"
                        target="_blank"
                        rel="noreferrer"
                        className="text-zinc-500 hover:text-white transition-colors"
                    >
                        Twitter
                    </a>
                    <a
                        href="https://linkedin.com"
                        target="_blank"
                        rel="noreferrer"
                        className="text-zinc-500 hover:text-white transition-colors"
                    >
                        LinkedIn
                    </a>
                    <a
                        href="mailto:contact@example.com"
                        className="text-zinc-500 hover:text-white transition-colors"
                    >
                        Email
                    </a>
                </div>
            </div>
        </footer>
    );
}
