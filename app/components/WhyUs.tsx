const reasons = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
    title: "Kualitas Premium",
    desc: "Setiap hidangan dibuat dari bahan-bahan segar pilihan dengan standar kualitas internasional yang ketat dan konsisten.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Tim Profesional",
    desc: "Tim chef dan staf kami berpengalaman lebih dari 10 tahun di industri kuliner dengan rekam jejak yang terbukti.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Layanan Cepat & Tepat",
    desc: "Kami berkomitmen untuk selalu tepat waktu dalam setiap pengiriman dan layanan demi kepuasan pelanggan.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: "Inovasi Tanpa Henti",
    desc: "Kami terus berinovasi mengikuti tren kuliner global sambil mempertahankan cita rasa lokal yang autentik.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Harga Kompetitif",
    desc: "Kami menawarkan harga yang transparan dan kompetitif tanpa mengorbankan kualitas produk dan layanan.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    title: "Kepuasan Pelanggan",
    desc: "Kepuasan Anda adalah prioritas utama kami. Lebih dari 500 klien puas telah mempercayakan kebutuhan kuliner mereka kepada kami.",
  },
];

export default function WhyUs() {
  return (
    <section className="py-20 bg-[#f5f0e8]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-[#c9a84c] text-sm font-semibold tracking-widest uppercase mb-3">
            Our Advantages
          </p>
          <h2 className="text-[#1e3a2f] text-3xl md:text-4xl font-bold">
            Why Choose Us
          </h2>
          <div className="w-16 h-0.5 bg-[#c9a84c] mx-auto mt-4" />
          <p className="text-gray-500 mt-4 max-w-xl mx-auto text-sm">
            Kami bukan sekadar penyedia layanan kuliner — kami adalah mitra terpercaya yang memahami kebutuhan unik setiap pelanggan.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((r, i) => (
            <div key={i} className="flex gap-5 group">
              <div className="w-16 h-16 rounded-xl bg-[#1e3a2f]/5 flex items-center justify-center text-[#1e3a2f] flex-shrink-0 group-hover:bg-[#1e3a2f] group-hover:text-white transition-colors duration-300">
                {r.icon}
              </div>
              <div>
                <h3 className="text-[#1e3a2f] font-bold text-base mb-2">{r.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{r.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
