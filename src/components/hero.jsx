export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-b from-midnight via-[#343958] to-[#687BBA] px-6 pt-13"
    >
      <div className="absolute inset-0 bg-[url('/images/thumb-ocean.jpg')] bg-cover bg-center"></div>
      <div className="absolute inset-0 bg-midnight/25 backdrop-blur-[2px]"></div>
      <div className="absolute -right-32 top-20 h-96 w-96 rounded-full bg-teal/15 blur-[120px]"></div>
      <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-coral/15 blur-[120px]"></div>
      <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow/30 blur-[120px]"></div>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center text-center">
        <div className="max-w-3xl">
          <h1 className="text-5xl font-semibold leading-[1.12] tracking-tight text-moonlight sm:text-6xl md:text-7xl">
            Design with clarity,<br></br>
            <span className="text-[#C8B9F0] drop-shadow-md">
              Build with soul
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-xl text-base leading-8 text-moonlight/75 md:text-lg">
            Exploring technology through thoughtful design, software
            development, and artificial intelligence. Turning ideas into
            meaningful digital experiences.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a href="#projects" className="rounded-full bg-[#B7A9DB] px-7 py-3.5 text-sm font-semibold text-midnight shadow-lg shadow-aurora-lavender/20 transition duration-300 hover:bg-starlight-sand">
              Explore My Projects
            </a>
          </div>
        </div>

      </div>
      <div
        className="pointer-events-none absolute bottom-0 left-0 z-[1] h-[40vh] w-full"
        style={{
            background: `linear-gradient(to bottom,
            rgba(241,239,244,0) 0%,
            rgba(241,239,244,0.03) 12%,
            rgba(241,239,244,0.10) 24%,
            rgba(241,239,244,0.22) 36%,
            rgba(241,239,244,0.40) 48%,
            rgba(241,239,244,0.62) 62%,
            rgba(241,239,244,0.82) 76%,
            rgba(241,239,244,0.95) 90%,
            #F1EFF4 100%)`,
        }}
        />
    </section>
  );
}
