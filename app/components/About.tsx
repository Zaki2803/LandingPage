import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative h-[500px] rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/owner.jpeg"
                alt="Adya Tanaya Pinasthika - Founder PT Adya Culinary Ventures"
                fill
                className="object-cover object-[center_19%]"
              />
              {/* Name overlay at bottom */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#1e3a2f]/90 to-transparent px-6 py-5">
                <p className="text-white font-bold text-lg leading-tight">Adya Tanaya Pinasthika</p>
                <p className="text-[#c9a84c] text-sm tracking-wider mt-0.5">Founder & CEO</p>
              </div>
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-6 bg-[#1e3a2f] text-white px-6 py-4 rounded shadow-lg">
              <p className="text-3xl font-bold text-[#c9a84c]">10+</p>
              <p className="text-xs text-white/80 mt-1">Years of Excellence</p>
            </div>
          </div>

          {/* Text Content */}
          <div className="lg:pl-8">
            <p className="text-[#c9a84c] text-sm font-semibold tracking-widest uppercase mb-3">
              About Us
            </p>
            <h2 className="text-[#1e3a2f] text-3xl md:text-4xl font-bold leading-tight mb-6">
              Cutting Culinary <br />
              <span className="text-[#c9a84c] font-serif italic">Excellence & Integrity</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-5">
              PT Adya Culinary Ventures adalah perusahaan kuliner terkemuka yang berdedikasi untuk 
              menghadirkan pengalaman kuliner terbaik. Dengan tim profesional berpengalaman, kami 
              menggabungkan inovasi modern dengan cita rasa autentik.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Dari layanan katering premium hingga konsultasi restoran, kami hadir sebagai mitra 
              strategis yang mendorong pertumbuhan bisnis kuliner Anda dengan standar kualitas tertinggi.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="text-center p-4 bg-[#f5f0e8] rounded-lg">
                <p className="text-2xl font-bold text-[#1e3a2f]">500+</p>
                <p className="text-xs text-gray-500 mt-1">Happy Clients</p>
              </div>
              <div className="text-center p-4 bg-[#f5f0e8] rounded-lg">
                <p className="text-2xl font-bold text-[#1e3a2f]">50+</p>
                <p className="text-xs text-gray-500 mt-1">Menu Varieties</p>
              </div>
              <div className="text-center p-4 bg-[#f5f0e8] rounded-lg">
                <p className="text-2xl font-bold text-[#1e3a2f]">10+</p>
                <p className="text-xs text-gray-500 mt-1">Years Experience</p>
              </div>
            </div>

            <a
              href="#services"
              className="inline-block bg-[#1e3a2f] text-white font-semibold px-8 py-3 rounded text-sm hover:bg-[#2d5a3d] transition-colors"
            >
              Discover Our Services
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
