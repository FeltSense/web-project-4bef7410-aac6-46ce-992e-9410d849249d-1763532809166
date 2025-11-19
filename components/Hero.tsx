'use client';

import { useEffect, useState } from 'react';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      {/* Background Image with Parallax Effect */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 scale-105"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=2400&auto=format&fit=crop)',
            transform: isVisible ? 'scale(1)' : 'scale(1.1)',
          }}
        ></div>
        {/* Gradient Overlays for Depth */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20"></div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-6 flex items-center">
        <div className="max-w-2xl">
          {/* Subtitle */}
          <div
            className={`mb-6 overflow-hidden transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <p className="text-amber-300 tracking-[0.4em] uppercase text-xs font-light mb-2">
              Spring/Summer 2025
            </p>
            <div className="w-24 h-[1px] bg-amber-300"></div>
          </div>

          {/* Main Heading */}
          <h1
            className={`text-7xl md:text-8xl lg:text-9xl font-extralight text-white mb-8 leading-[0.9] tracking-tight transition-all duration-1000 delay-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <span className="block">Refined</span>
            <span className="block italic font-light text-amber-200">Elegance</span>
          </h1>

          {/* Description */}
          <p
            className={`text-gray-200 text-lg md:text-xl font-light leading-relaxed mb-12 max-w-lg tracking-wide transition-all duration-1000 delay-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            Discover the intersection of timeless sophistication and contemporary
            design. Where every piece tells a story of craftsmanship.
          </p>

          {/* CTA Buttons */}
          <div
            className={`flex flex-col sm:flex-row gap-6 transition-all duration-1000 delay-900 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <a
              href="#collections"
              className="group relative inline-flex items-center justify-center px-10 py-4 bg-white text-black text-sm tracking-[0.2em] uppercase font-light overflow-hidden transition-all duration-500 hover:tracking-[0.3em]"
            >
              <span className="relative z-10">Explore Collection</span>
              <div className="absolute inset-0 bg-amber-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              <span className="relative z-10 ml-3 transform group-hover:translate-x-2 transition-transform duration-300">
                →
              </span>
            </a>

            <a
              href="#editorial"
              className="group relative inline-flex items-center justify-center px-10 py-4 border border-white text-white text-sm tracking-[0.2em] uppercase font-light overflow-hidden transition-all duration-500 hover:tracking-[0.3em] hover:border-amber-300"
            >
              <span className="relative z-10 group-hover:text-black transition-colors duration-500">
                View Editorial
              </span>
              <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              <span className="relative z-10 ml-3 transform group-hover:translate-x-2 transition-transform duration-300 group-hover:text-black">
                →
              </span>
            </a>
          </div>

          {/* Decorative Line */}
          <div
            className={`mt-16 flex items-center space-x-4 transition-all duration-1000 delay-1100 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <div className="w-16 h-[1px] bg-amber-300"></div>
            <p className="text-gray-300 text-xs tracking-[0.3em] uppercase font-light">
              Handcrafted Excellence
            </p>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        className={`absolute bottom-12 left-1/2 transform -translate-x-1/2 flex flex-col items-center transition-all duration-1000 delay-1300 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <p className="text-white text-xs tracking-[0.3em] uppercase font-light mb-4 rotate-180 writing-mode-vertical">
          Scroll
        </p>
        <div className="w-[1px] h-16 bg-gradient-to-b from-amber-300 to-transparent animate-pulse"></div>
      </div>

      {/* Side Information */}
      <div
        className={`hidden lg:block absolute right-12 top-1/2 transform -translate-y-1/2 transition-all duration-1000 delay-1100 ${
          isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
        }`}
      >
        <div className="flex flex-col space-y-8">
          <a
            href="#instagram"
            className="text-white hover:text-amber-300 transition-colors duration-300"
          >
            <svg
              className="w-5 h-5"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
          </a>
          <a
            href="#pinterest"
            className="text-white hover:text-amber-300 transition-colors duration-300"
          >
            <svg
              className="w-5 h-5"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 0c-6.627 0-12 5.372-12 12 0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146 1.124.347 2.317.535 3.554.535 6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
            </svg>
          </a>
          <div className="w-[1px] h-20 bg-gradient-to-b from-white/50 to-transparent mx-auto"></div>
        </div>
      </div>

      <style jsx global>{`
        .writing-mode-vertical {
          writing-mode: vertical-rl;
        }
      `}</style>
    </section>
  );
}
