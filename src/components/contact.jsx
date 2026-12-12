
export default function Contact() {
    return (
        <section id="contact" className="relative z-10 bg-moonlight px-8 pb-12 pt-32">
            <div className="mx-auto max-w-6xl text-center">
                <p data-reveal data-reveal-order="0" className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-teal">
                    Get in Touch
                </p>

                <h2 data-reveal data-reveal-order="1" className="text-4xl font-semibold leading-tight text-ink md:text-6xl">
                    Let&apos;s Connect
                    <span className="block text-coral">and Create Something Meaningful</span>
                </h2>

                <p data-reveal data-reveal-order="2" className="mx-auto mt-6 max-w-xl text-base leading-8 text-muted-steel-blue md:text-lg">
                    Whether it&apos;s an opportunity, a collaboration, or just a conversation,
                    my inbox is always open.
                </p>

                <a
                    data-reveal
                    data-reveal-order="3"
                    href="mailto:husniulyaa11@gmail.com"
                    className="mt-10 inline-block rounded-full bg-ink px-8 py-3.5 text-sm font-semibold text-moonlight shadow-lg transition duration-300 hover:bg-teal"
                >
                    Say Hello
                </a>

                <div className="mt-14 flex justify-center gap-8 text-sm font-medium text-muted-steel-blue">
                    <a data-reveal data-reveal-order="4" href="https://github.com/husniulyaa" target="_blank" rel="noopener noreferrer" className="transition hover:text-teal">
                        GitHub
                    </a>
                    <a data-reveal data-reveal-order="5" href="https://www.linkedin.com/in/husni-ulyaa-khanifah-346933361/" target="_blank" rel="noopener noreferrer" className="transition hover:text-teal">
                        LinkedIn
                    </a>
                </div>

                <div data-reveal data-reveal-order="6" className="mt-20 border-t border-ink/10 pt-8 text-sm text-ink/45">
                    © 2026 Husni Ulyaa Khanifah. All rights reserved.
                </div>
            </div>
        </section>
    );
}
