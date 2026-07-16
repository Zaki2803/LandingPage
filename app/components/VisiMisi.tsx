export default function VisiMisi() {
  return (
    <section className="py-20 bg-[#1e3a2f]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-[#c9a84c] text-sm font-semibold tracking-widest uppercase mb-3">
            Our Foundation
          </p>
          <h2 className="text-white text-3xl md:text-4xl font-bold">
            Visi & Misi
          </h2>
          <div className="w-16 h-0.5 bg-[#c9a84c] mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Visi */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-8 hover:bg-white/10 transition-colors">
            <div className="w-12 h-12 bg-[#c9a84c] rounded-full flex items-center justify-center mb-6">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </div>
            <h3 className="text-[#c9a84c] text-xl font-bold mb-4">Visi Kami</h3>
            <p className="text-white/80 leading-relaxed text-sm">
              Menjadi perusahaan kuliner terkemuka di Indonesia yang diakui atas inovasi, 
              kualitas, dan komitmen kami dalam menghadirkan pengalaman kuliner yang tak terlupakan 
              bagi setiap pelanggan, mitra, dan komunitas yang kami layani.
            </p>
          </div>

          {/* Misi */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-8 hover:bg-white/10 transition-colors">
            <div className="w-12 h-12 bg-[#c9a84c] rounded-full flex items-center justify-center mb-6">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-[#c9a84c] text-xl font-bold mb-4">Misi Kami</h3>
            <ul className="space-y-3">
              {[
                "Menghadirkan cita rasa autentik dengan sentuhan inovasi modern",
                "Memberikan pelayanan prima yang melampaui ekspektasi pelanggan",
                "Membangun kemitraan strategis yang saling menguntungkan",
                "Mendorong pertumbuhan industri kuliner Indonesia secara berkelanjutan",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-white/80 text-sm">
                  <span className="w-5 h-5 rounded-full bg-[#c9a84c]/20 border border-[#c9a84c] text-[#c9a84c] flex items-center justify-center text-xs flex-shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10">
          {[
            { label: "Innovate", desc: "Selalu berinovasi dalam setiap aspek kuliner" },
            { label: "Create", desc: "Menciptakan pengalaman kuliner yang unik dan berkesan" },
            { label: "Serve", desc: "Melayani dengan sepenuh hati dan profesionalisme tinggi" },
          ].map((v, i) => (
            <div key={i} className="text-center p-6 border-t border-[#c9a84c]/30">
              <h4 className="text-[#c9a84c] text-lg font-bold italic font-serif mb-2">{v.label}</h4>
              <p className="text-white/60 text-sm">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
