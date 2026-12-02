import Image from "next/image";
import Link from "next/link";

const columns = [
    {
        title: "Explore",
        links: [
            { label: "Home", href: "/" },
            { label: "Articles", href: "/articles" },
            { label: "Categories", href: "/categories" },
            { label: "About", href: "/about" },
        ],
    },
    {
        title: "Categories",
        links: [
            { label: "Reactor Physics", href: "/categories/reactor-physics" },
            { label: "Safety & Regulation", href: "/categories/safety" },
            { label: "Fuel Cycles", href: "/categories/fuel-cycles" },
            { label: "Waste Management", href: "/categories/waste" },
        ],
    },
    {
        title: "Legal",
        links: [
            { label: "Privacy Policy", href: "/privacy" },
            { label: "Terms of Use", href: "/terms" },
            { label: "Contact", href: "/contact" },
        ],
    },
];

const Footer = () => {
    return (
        <footer className="mt-auto border-t border-black/10 bg-background dark:border-white/10">
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                <div className="mt-12 grid grid-cols-3 items-center justify-between gap-4 border-t border-black/10 pt-6 text-sm text-foreground/50 sm:flex-row dark:border-white/10">
                    <div className="space-y-1">
                        <Link href="/" className="flex items-center gap-2">
                            <Image
                                src="/nuclear-journal-logo.png"
                                alt="Nuclear Journals"
                                width={100}
                                height={100}
                                className="h-40 w-40 object-contain"
                            />
                            {/* <span className="text-lg font-semibold tracking-tight">
                                Nuclear Journals
                            </span> */}
                        </Link>
                        <p className="max-w-xs text-xs text-foreground/60">
                            Nuclear Journal is an editorial publication, not a formal academic peer-reviewed journal.
                        </p>
                    </div>
                    
                    <p>
                        © {new Date().getFullYear()} Nuclear Journals. All rights
                        reserved.
                    </p>
                    <Link href='https://kamrulhsumit.vercel.app/'>Developed By</Link>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
