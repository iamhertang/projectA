import ProductCard from "./ProductCard";

const products = [
  {
    name: "Bakso Ikan Original",
    description:
      "Tekstur kenyal, cita rasa ikan tenggiri asli yang lembut dan gurih. Cocok untuk semua usia dan berbagai sajian.",
    price: "Rp 35.000 / pack",
    badge: "Terlaris",
    gradientFrom: "#FDE8D8",
    gradientTo: "#FDDEC9",
    emoji: "🐠",
  },
  {
    name: "Bakso Ikan Udang",
    description:
      "Perpaduan ikan dan udang segar yang menghasilkan rasa manis alami dan tekstur unik yang menggugah selera.",
    price: "Rp 40.000 / pack",
    badge: "Baru",
    gradientFrom: "#D8F0EE",
    gradientTo: "#B2E0DE",
    emoji: "🦐",
  },
  {
    name: "Bakso Ikan Pedas",
    description:
      "Bumbu cabai pilihan yang meresap sempurna ke dalam bakso. Cocok bagi pecinta rasa pedas yang autentik.",
    price: "Rp 38.000 / pack",
    badge: "Favorit",
    gradientFrom: "#FDDEC9",
    gradientTo: "#F4C09A",
    emoji: "🌶️",
  },
  {
    name: "Bakso Ikan Keju",
    description:
      "Kejutan keju mozzarella leleh di dalam bakso ikan yang gurih. Favorit si kecil dan penggemar keju!",
    price: "Rp 42.000 / pack",
    badge: "Istimewa",
    gradientFrom: "#FDF4D8",
    gradientTo: "#FDEAB2",
    emoji: "🧀",
  },
];

export default function ProductShowcase() {
  return (
    <section id="products" className="bg-brand-cream py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-14">
          {/* Decorative line */}
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="block h-px w-12 bg-brand-teal-light" />
            <span className="font-sans text-brand-teal font-semibold text-sm tracking-widest uppercase">
              Menu Pilihan
            </span>
            <span className="block h-px w-12 bg-brand-teal-light" />
          </div>

          <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-ink mb-4">
            Produk Pilihan Kami
          </h2>
          <p className="font-sans text-brand-muted text-base sm:text-lg max-w-xl mx-auto">
            Setiap bakso dibuat dengan cinta, dari ikan pilihan terbaik.
            Segar setiap hari, tanpa bahan pengawet.
          </p>
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.name} {...product} />
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-10 text-center">
          <p className="font-sans text-brand-muted text-sm">
            Semua produk tersedia dalam ukuran 200g, 400g, dan 1kg.{" "}
            <a
              href="#"
              className="text-brand-teal hover:text-brand-teal font-semibold underline underline-offset-2"
            >
              Hubungi kami
            </a>{" "}
            untuk pemesanan grosir.
          </p>
        </div>
      </div>
    </section>
  );
}
