'use client';

import { useState, useEffect } from 'react';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="relative">
              <span
                className={`text-3xl font-light tracking-[0.3em] transition-colors duration-300 ${
                  scrolled ? 'text-black' : 'text-white'
                }`}
              >
                ATELIER
              </span>
              <span
                className={`ml-2 text-3xl font-extralight italic tracking-wider transition-colors duration-300 ${
                  scrolled ? 'text-amber-600' : 'text-amber-300'
                }`}
              >
                Luxe
              </span>
            </div>
          </div>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex items-center space-x-12">
            {['Collections', 'New Arrivals', 'Editorial', 'Atelier', 'Contact'].map(
              (item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase().replace(' ', '-')}`}
                    className={`relative text-sm tracking-[0.2em] uppercase font-light transition-colors duration-300 group ${
                      scrolled
                        ? 'text-gray-800 hover:text-black'
                        : 'text-white hover:text-amber-200'
                    }`}
                  >
                    {item}
                    <span
                      className={`absolute -bottom-1 left-0 w-0 h-[1px] transition-all duration-300 group-hover:w-full ${
                        scrolled ? 'bg-black' : 'bg-amber-300'
                      }`}
                    ></span>
                  </a>
                </li>
              )
            )}
          </ul>

          {/* Icons & Mobile Menu Button */}
          <div className="flex items-center space-x-6">
            <button
              className={`hidden md:block transition-colors duration-300 ${
                scrolled ? 'text-gray-800 hover:text-black' : 'text-white hover:text-amber-200'
              }`}
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </button>
            <button
              className={`hidden md:block transition-colors duration-300 ${
                scrolled ? 'text-gray-800 hover:text-black' : 'text-white hover:text-amber-200'
              }`}
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`lg:hidden transition-colors duration-300 ${
                scrolled ? 'text-gray-800' : 'text-white'
              }`}
            >
              <div className="w-6 flex flex-col space-y-1.5">
                <span
                  className={`block h-[1px] w-full transition-all duration-300 ${
                    scrolled ? 'bg-gray-800' : 'bg-white'
                  } ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}
                ></span>
                <span
                  className={`block h-[1px] w-full transition-all duration-300 ${
                    scrolled ? 'bg-gray-800' : 'bg-white'
                  } ${menuOpen ? 'opacity-0' : ''}`}
                ></span>
                <span
                  className={`block h-[1px] w-full transition-all duration-300 ${
                    scrolled ? 'bg-gray-800' : 'bg-white'
                  } ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}
                ></span>
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-white z-40 lg:hidden transition-all duration-500 ${
          menuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full space-y-8">
          {['Collections', 'New Arrivals', 'Editorial', 'Atelier', 'Contact'].map(
            (item, index) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                onClick={() => setMenuOpen(false)}
                className="text-2xl tracking-[0.3em] uppercase font-light text-gray-900 hover:text-amber-600 transition-all duration-300 transform hover:scale-110"
                style={{
                  animation: menuOpen
                    ? `fadeInUp 0.6s ease-out ${index * 0.1}s forwards`
                    : 'none',
                  opacity: menuOpen ? 1 : 0,
                }}
              >
                {item}
              </a>
            )
          )}
          <div className="flex space-x-6 pt-8">
            <button className="text-gray-800 hover:text-amber-600 transition-colors duration-300">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </button>
            <button className="text-gray-800 hover:text-amber-600 transition-colors duration-300">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  );
}
