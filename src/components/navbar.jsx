const navLinks = [
    {label: "Home", href:"#home"},
    {label: "About Me", href:"#about"},
    {label: "Projects", href:"#projects"},
    {label: "Contact", href:"#contact"}
];

export default function Navbar(){
    return(
        <nav className="navbar-enter fixed left-1/2 top-4 z-50 w-[calc(100%-1rem)] max-w-6xl -translate-x-1/2 rounded-full border border-white/40 bg-cream/70 px-3 py-3 shadow-lg shadow-ink/10 backdrop-blur-xl sm:top-5 sm:w-[90%] sm:px-6">
            <div className="flex flex-col items-center gap-2 sm:flex-row sm:justify-between">
                <a data-reveal data-reveal-order="0" href="#home" className="text-xs font-semibold tracking-wide text-ink sm:text-sm md:text-base">
                    Husni Ulyaa Khanifah
                </a>

                <div className="flex items-center gap-4 sm:gap-7">
                    {navLinks.map((link, index) => (
                        <a data-reveal data-reveal-order={index + 1} key={link.href} href={link.href} className="nav-link text-[11px] text-muted-steel-blue transition duration-300 hover:text-teal sm:text-xs">
                            {link.label}
                        </a>
                    ))}
                </div>
            </div>
        </nav>
    );
}
