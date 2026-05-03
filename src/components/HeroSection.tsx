export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center bg-brand-cream overflow-hidden">
      {/* Background decorative blobs */}
      <div
        className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full blur-3xl opacity-40 pointer-events-none"
        style={{ background: "radial-gradient(circle, #FDDEC9, #FDF8F3)" }}
      />
      <div
        className="absolute bottom-0 -left-24 w-[350px] h-[350px] rounded-full blur-3xl opacity-30 pointer-events-none"
        style={{ background: "radial-gradient(circle, #B2E0DE, #FDF8F3)" }}
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-24 pt-32">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left: Text content */}
          <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* Eyebrow badge */}
            <div className="inline-flex items-center gap-2 bg-brand-peach-light text-brand-peach-dark font-sans font-semibold text-xs sm:text-sm px-4 py-2 rounded-full mb-6">
              <span>🐟</span>
              <span>Buatan Tangan Sejak 1985</span>
            </div>

            {/* Headline */}
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-brand-ink leading-tight tracking-tight mb-6">
              Dari Tangan{" "}
              <span className="text-brand-teal italic">Akang,</span>
              <br />
              Untuk Meja{" "}
              <span className="relative inline-block">
                Makanmu
                <svg
                  viewBox="0 0 200 12"
                  className="absolute -bottom-2 left-0 w-full"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M0 6 Q25 0 50 6 Q75 12 100 6 Q125 0 150 6 Q175 12 200 6"
                    stroke="#FDDEC9"
                    strokeWidth="4"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            {/* Subheading */}
            <p className="font-sans text-brand-muted text-base sm:text-lg leading-relaxed max-w-md mb-8">
              Bakso ikan segar buatan tangan, tanpa pengawet, penuh cinta.
              Dari dapur Akang langsung ke meja makanmu.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <a
                href="#products"
                className="flex items-center gap-2 bg-brand-peach hover:bg-brand-peach-dark text-white font-sans font-semibold px-7 py-3.5 rounded-full transition-colors shadow-sm hover:shadow-md"
              >
                Lihat Produk Kami
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#about"
                className="font-sans font-medium text-brand-teal hover:text-brand-ink underline underline-offset-4 transition-colors"
              >
                Pelajari Lebih Lanjut
              </a>
            </div>
          </div>

          {/* Right: Decorative visual */}
          <div className="flex-1 flex items-center justify-center relative">
            {/* Main circular display */}
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-full border-8 border-brand-peach-light" />
              {/* Inner gradient circle */}
              <div
                className="absolute inset-4 rounded-full flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, #FDDEC9 0%, #FDF8F3 50%, #B2E0DE 100%)",
                }}
              >
                {/* Fish bowl illustration */}
                <svg
                  viewBox="0 0 200 200"
                  className="w-48 h-48 sm:w-56 sm:h-56"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-label="Ilustrasi bakso ikan"
                >
                  {/* Bowl */}
                  <ellipse cx="100" cy="140" rx="70" ry="20" fill="#EDE0D4" />
                  <path d="M30 120 Q30 160 100 165 Q170 160 170 120 Z" fill="#F4A07A" opacity="0.3" />
                  <path d="M30 120 Q30 165 100 170 Q170 165 170 120" stroke="#D97348" strokeWidth="3" fill="none" />
                  {/* Broth/soup */}
                  <ellipse cx="100" cy="120" rx="70" ry="15" fill="#FDE8D8" />
                  {/* Steam lines */}
                  <path d="M70 100 Q72 90 70 80" stroke="#B2E0DE" strokeWidth="2" strokeLinecap="round" fill="none" />
                  <path d="M100 95 Q102 83 100 72" stroke="#B2E0DE" strokeWidth="2" strokeLinecap="round" fill="none" />
                  <path d="M130 100 Q132 90 130 80" stroke="#B2E0DE" strokeWidth="2" strokeLinecap="round" fill="none" />
                  {/* Bakso balls */}
                  <circle cx="85" cy="118" r="16" fill="#F4A07A" />
                  <circle cx="85" cy="118" r="16" fill="url(#ball1)" />
                  <circle cx="115" cy="115" r="18" fill="#D97348" opacity="0.9" />
                  <circle cx="100" cy="125" r="14" fill="#F4A07A" opacity="0.95" />
                  {/* Shine on balls */}
                  <circle cx="80" cy="113" r="4" fill="white" opacity="0.4" />
                  <circle cx="110" cy="110" r="5" fill="white" opacity="0.4" />
                  <circle cx="96" cy="120" r="3.5" fill="white" opacity="0.4" />
                  {/* Garnish - green onion */}
                  <path d="M95 108 Q98 98 96 88" stroke="#4AADA8" strokeWidth="3" strokeLinecap="round" fill="none" />
                  <path d="M100 106 Q104 96 103 86" stroke="#4AADA8" strokeWidth="3" strokeLinecap="round" fill="none" />
                  <defs>
                    <radialGradient id="ball1" cx="40%" cy="35%" r="60%">
                      <stop offset="0%" stopColor="#FDDEC9" />
                      <stop offset="100%" stopColor="#F4A07A" />
                    </radialGradient>
                  </defs>
                </svg>
              </div>
            </div>

            {/* Floating stat badges */}
            <div className="absolute -top-2 -left-4 sm:top-4 sm:-left-8 bg-white rounded-2xl px-4 py-3 shadow-md flex items-center gap-2">
              <span className="text-2xl">✓</span>
              <div>
                <div className="font-sans font-semibold text-brand-ink text-xs">100% Segar</div>
                <div className="font-sans text-brand-muted text-xs">Tanpa pengawet</div>
              </div>
            </div>

            <div className="absolute -bottom-2 -right-4 sm:bottom-4 sm:-right-8 bg-white rounded-2xl px-4 py-3 shadow-md flex items-center gap-2">
              <span className="text-2xl">🐟</span>
              <div>
                <div className="font-sans font-semibold text-brand-ink text-xs">Ikan Pilihan</div>
                <div className="font-sans text-brand-muted text-xs">Tenggiri & kakap</div>
              </div>
            </div>

            <div className="absolute top-1/2 -right-2 sm:-right-6 -translate-y-1/2 bg-brand-teal rounded-2xl px-4 py-3 shadow-md">
              <div className="font-sans font-bold text-white text-lg">40+</div>
              <div className="font-sans text-white/80 text-xs">Tahun pengalaman</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
