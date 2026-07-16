const testimonials = [
  {
    name: "Budi Santoso",
    role: "CEO, Santoso Group",
    text: "PT Adya Culinary Ventures telah menjadi mitra terpercaya kami selama 3 tahun. Kualitas makanan dan profesionalisme tim mereka benar-benar luar biasa. Setiap event korporat kami selalu sukses berkat mereka.",
    rating: 5,
    initial: "B",
  },
  {
    name: "Sari Dewi",
    role: "Event Organizer",
    text: "Saya sangat terkesan dengan layanan katering mereka. Dari persiapan hingga eksekusi, semuanya berjalan sempurna. Para tamu selalu memuji cita rasa masakannya. Definitely recommended!",
    rating: 5,
    initial: "S",
  },
  {
    name: "Ahmad Fauzi",
    role: "Pemilik Restoran Rasa Nusantara",
    text: "Konsultasi dari tim Adya Culinary sangat membantu pengembangan restoran saya. Mereka memberikan insight yang valuable dan solusi praktis yang langsung bisa diterapkan.",
    rating: 5,
    initial: "A",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-[#f5f0e8]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-[#c9a84c] text-sm font-semibold tracking-widest uppercase mb-3">
            What They Say
          </p>
          <h2 className="text-[#1e3a2f] text-3xl md:text-4xl font-bold">
            Testimonials
          </h2>
          <div className="w-16 h-0.5 bg-[#c9a84c] mx-auto mt-4" />
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-white rounded-xl p-7 shadow-sm hover:shadow-md transition-shadow duration-300 relative"
            >
              {/* Quote mark */}
              <div className="text-[#c9a84c] text-6xl font-serif leading-none mb-4 opacity-30 absolute top-4 right-6">
                &ldquo;
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <svg key={j} className="w-4 h-4 text-[#c9a84c]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className="text-gray-600 text-sm leading-relaxed mb-6 italic">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 border-t border-gray-100 pt-4">
                <div className="w-10 h-10 rounded-full bg-[#1e3a2f] flex items-center justify-center text-white font-bold text-sm">
                  {t.initial}
                </div>
                <div>
                  <p className="text-[#1e3a2f] font-bold text-sm">{t.name}</p>
                  <p className="text-gray-400 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Logo centered at bottom */}
        <div className="flex justify-center mt-12">
          <div className="text-center">
            <div className="text-[#c9a84c] font-serif text-2xl font-bold">Adya Culinary</div>
            <p className="text-gray-400 text-xs tracking-widest mt-1">INNOVATE • CREATE • SERVE</p>
          </div>
        </div>
      </div>
    </section>
  );
}
