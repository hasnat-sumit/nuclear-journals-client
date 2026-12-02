import Image from "next/image";
import Link from "next/link";

const links = [
    { label: "Home", href: "/" },
    { label: "Articles", href: "/articles" },
    { label: "Categories", href: "/categories" },
    { label: "About", href: "/about" },
];

const Navbar = () => {
    return (
        <header className="sticky top-0 z-50 border-b border-black/10 bg-background/80 backdrop-blur-md dark:border-white/10">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
                <Link href="/" className="flex items-center gap-2">
                    <Image
                        src="/nuclear-journal-logo.png"
                        alt="Nuclear Journals"
                        width={100}
                        height={100}
                        priority
                        className="h-20 w-20 object-contain"
                    />
                    {/* <span className="text-lg font-semibold tracking-tight">
                        Nuclear Journals
                    </span> */}
                </Link>

                <nav className="hidden items-center gap-8 md:flex">
                    {links.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="text-sm font-medium text-foreground/70 transition-colors hover:text-foreground"
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                <div className="flex items-center gap-2">
                    <Link
                        href="/login"
                        className="rounded-lg px-4 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-black/5 hover:text-foreground dark:hover:bg-white/10"
                    >
                        Log In
                    </Link>
                    <Link
                        href="/register"
                        className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-500"
                    >
                        Register
                    </Link>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
