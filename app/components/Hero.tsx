import Image from "next/image";

export default function Hero() {
  return (
    <section id="home" className="relative w-full h-screen min-h-[600px] flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/background.png"
          alt="Hero Background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-[#1e3a2f]/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-xl">
          <p className="text-[#c9a84c] text-sm font-medium tracking-widest uppercase mb-4">
            PT Adya Culinary Ventures
          </p>
          <h1 className="text-white text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
            Innovate {" "}
            <span className="text-[#c9a84c]">Create</span> {" "}
            <br />
            <span className="italic font-serif">Serve</span>
          </h1>
          <p className="text-white/80 text-base md:text-lg leading-relaxed mb-8 max-w-md">
            Kami hadir untuk mengangkat standar kuliner Anda ke level berikutnya. 
            Dari konsep hingga eksekusi, kami adalah mitra terpercaya dalam setiap perjalanan kuliner Anda.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#services"
              className="bg-[#c9a84c] text-white font-semibold px-8 py-3 rounded text-sm hover:bg-[#b8963e] transition-colors text-center"
            >
              Our Services
            </a>
            <a
              href="#about"
              className="border border-white text-white font-semibold px-8 py-3 rounded text-sm hover:bg-white hover:text-[#1e3a2f] transition-colors text-center"
            >
              Learn More
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <span className="text-white/60 text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-10 bg-white/40 animate-pulse" />
      </div>
    </section>
  );
}
