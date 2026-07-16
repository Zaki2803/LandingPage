import Image from "next/image";

const products = [
  { img: "/produtc1.png", name: "Nasi Liwet Spesial", category: "Indonesian Cuisine", price: "Rp 85.000" },
  { img: "/product2.png", name: "Grilled Salmon", category: "Western Cuisine", price: "Rp 145.000" },
  { img: "/product3.png", name: "Gourmet Burger", category: "Fast Premium", price: "Rp 95.000" },
  { img: "/product4.png", name: "Ayam Bakar Madu", category: "Indonesian Cuisine", price: "Rp 75.000" },
  { img: "/product5.png", name: "Pasta Carbonara", category: "Italian Cuisine", price: "Rp 110.000" },
  { img: "/product6.png", name: "Beef Rendang", category: "Indonesian Cuisine", price: "Rp 90.000" },
];

export default function Products() {
  return (
    <section id="products" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-[#c9a84c] text-sm font-semibold tracking-widest uppercase mb-3">
            Our Menu
          </p>
          <h2 className="text-[#1e3a2f] text-3xl md:text-4xl font-bold">
            Featured Products
          </h2>
          <div className="w-16 h-0.5 bg-[#c9a84c] mx-auto mt-4" />
          <p className="text-gray-500 mt-4 max-w-xl mx-auto text-sm">
            Nikmati sajian terbaik kami yang dibuat dengan bahan-bahan premium pilihan dan sentuhan keahlian chef profesional.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p, i) => (
            <div
              key={i}
              className="group rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={p.img}
                  alt={p.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="absolute top-3 left-3 bg-[#c9a84c] text-white text-xs font-semibold px-3 py-1 rounded-full">
                  {p.category}
                </span>
              </div>
              <div className="p-5 bg-[#f5f0e8]">
                <h3 className="text-[#1e3a2f] font-bold text-base mb-1">{p.name}</h3>
                <p className="text-[#c9a84c] font-semibold text-sm">{p.price}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="#contact"
            className="inline-block border-2 border-[#1e3a2f] text-[#1e3a2f] font-semibold px-10 py-3 rounded text-sm hover:bg-[#1e3a2f] hover:text-white transition-colors"
          >
            View Full Menu
          </a>
        </div>
      </div>
    </section>
  );
}
