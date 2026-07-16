import Image from "next/image";

const images = [
  { src: "/gallery1.png", span: "col-span-2 row-span-2" },
  { src: "/gallery2.png", span: "" },
  { src: "/gallery3.png", span: "" },
  { src: "/gallery4.png", span: "" },
  { src: "/gallery5.png", span: "" },
  { src: "/gallery6.png", span: "col-span-2" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-[#c9a84c] text-sm font-semibold tracking-widest uppercase mb-3">
            Our Work
          </p>
          <h2 className="text-[#1e3a2f] text-3xl md:text-4xl font-bold">
            Our Gallery
          </h2>
          <div className="w-16 h-0.5 bg-[#c9a84c] mx-auto mt-4" />
          <p className="text-gray-500 mt-4 max-w-xl mx-auto text-sm">
            Sekilas pandang karya-karya terbaik kami — dari sajian makanan hingga dekorasi meja yang memukau.
          </p>
        </div>

        {/* Masonry-style Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {images.map((img, i) => (
            <div
              key={i}
              className={`relative overflow-hidden rounded-xl group ${img.span}`}
            >
              <Image
                src={img.src}
                alt={`Gallery ${i + 1}`}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-[#1e3a2f]/0 group-hover:bg-[#1e3a2f]/40 transition-colors duration-300 flex items-center justify-center">
                <svg
                  className="w-10 h-10 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
