const navLinks = [
    {label: "Home", href:"#home"},
    {label: "About Me", href:"#about"},
    {label: "Projects", href:"#projects"},
    {label: "Contact", href:"#contact"}
];

export default function Navbar(){
    return(
        <nav className="fixed top-5 left-1/2 z-50 w-[90%] max-w-6xl -translate-x-1/2 rounded-full border border-white/40 bg-cream/70 px-6 py-3 shadow-lg shadow-ink/5 backdrop-blur-xl">
            <div className="flex items-center justify-between">
                <a href="#home" className="text-sm font-semibold tracking-wide text-ink md:text-base">
                    Husni Ulyaa Khanifah
                </a>

                <div className="flex items-center gap-7 md:flex">
                    {navLinks.map((link) => (
                        <a key={link.href} href={link.href} className="text-xs text-ink/65 transition duration-300 hover:text-teal">
                            {link.label}
                        </a>
                    ))}
                </div>
            </div>
        </nav>
    );
}
