export default function About() {
    return (
        <section id="about" className="bg-moonlight px-8 pt-32 pb-12">
            <div className="mx-auto max-w-6xl">
                <p data-reveal data-reveal-order="0" className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-teal">
                    A Little Introduction
                </p>

                <h2 data-reveal data-reveal-order="1" className="text-4xl font-semibold text-ink md:text-5xl">
                    A Little More About Me
                </h2>

                <div className="mt-10 grid gap-12 md:grid-cols-2">
                    <div>
                        <h3 data-reveal data-reveal-order="2" className="text-2xl font-semibold leading-snug text-ink md:text-3xl">
                            Curious by nature,
                            <span className="text-teal"> driven by ideas</span>
                        </h3>
                    </div>

                    <div>
                        <p data-reveal data-reveal-order="3" className="text-base leading-8 text-muted-steel-blue">
                            I&apos;m an Informatics undergraduate student at Universitas Diponegoro with a strong interest in software development and artificial intelligence, particularly computer vision and object detection. I&apos;m also interested in UI/UX design, which allows me to explore the creative side of building digital products.
                        </p>

                        <p data-reveal data-reveal-order="4" className="mt-5 text-base leading-8 text-muted-steel-blue">
                            I enjoy exploring new technologies, experimenting with ideas, and building digital solutions that combine functionality with thoughtful design to solve problems in the real world.
                        </p>
                    </div>
                </div>
            </div>

        </section>
    );
}