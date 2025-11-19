"use client";

import React from 'react';

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Isabelle Moreau",
      role: "Fashion Editor",
      location: "Paris",
      image: "https://i.pravatar.cc/150?img=5",
      quote: "Atelier Luxe transformed my entire wardrobe aesthetic. The attention to detail in every stitch, every fabric choice—it's pure artistry. I've never felt more confident stepping into a room.",
      rating: 5,
      featured: true,
      collection: "Spring/Summer '24"
    },
    {
      id: 2,
      name: "Victoria Chen",
      role: "Creative Director",
      location: "New York",
      image: "https://i.pravatar.cc/150?img=9",
      quote: "The craftsmanship is unparalleled. Each piece tells a story, and wearing Atelier Luxe makes me feel like I'm part of something extraordinary. True elegance redefined.",
      rating: 5,
      featured: false,
      collection: "Couture Line"
    },
    {
      id: 3,
      name: "Sophia Laurent",
      role: "Art Curator",
      location: "Milan",
      image: "https://i.pravatar.cc/150?img=16",
      quote: "I discovered Atelier Luxe at Fashion Week and haven't looked back. The silhouettes are timeless, the quality exceptional. This is what luxury should feel like—effortless and empowering.",
      rating: 5,
      featured: false,
      collection: "Evening Collection"
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-stone-50 via-white to-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header - Editorial Style */}
        <div className="text-center mb-20">
          <div className="inline-block mb-4">
            <span className="text-xs font-light tracking-[0.3em] uppercase text-stone-400 border-b border-stone-300 pb-2">Client Stories</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-light text-gray-900 mb-6 tracking-tight">
            Voices of <span className="italic font-serif">Elegance</span>
          </h2>
          <p className="text-lg text-gray-500 font-light max-w-2xl mx-auto leading-relaxed">
            Discover what our discerning clientele has to say about their Atelier Luxe experience
          </p>
        </div>

        {/* Featured Testimonial - Large Editorial Card */}
        {testimonials.filter(t => t.featured).map((testimonial) => (
          <div key={testimonial.id} className="mb-16 bg-white rounded-none shadow-2xl overflow-hidden border border-stone-100">
            <div className="grid md:grid-cols-2 gap-0">
              {/* Image Side */}
              <div className="relative h-96 md:h-auto bg-gradient-to-br from-stone-200 to-stone-300">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="w-48 h-48 rounded-full object-cover border-8 border-white shadow-2xl"
                    />
                    <div className="absolute -bottom-4 -right-4 bg-black text-white w-16 h-16 rounded-full flex items-center justify-center shadow-xl">
                      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content Side */}
              <div className="p-12 md:p-16 flex flex-col justify-center bg-white">
                <div className="mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-amber-400 text-xl">★</span>
                  ))}
                </div>
                
                <p className="text-2xl md:text-3xl font-light text-gray-800 mb-8 leading-relaxed italic">
                  "{testimonial.quote}"
                </p>
                
                <div className="border-t border-stone-200 pt-6">
                  <h4 className="text-xl font-medium text-gray-900 mb-1">{testimonial.name}</h4>
                  <p className="text-sm text-gray-500 font-light mb-2">{testimonial.role}</p>
                  <div className="flex items-center gap-4 text-xs text-gray-400 uppercase tracking-wider">
                    <span className="flex items-center gap-1">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                      </svg>
                      {testimonial.location}
                    </span>
                    <span className="text-stone-300">|</span>
                    <span>{testimonial.collection}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Grid of Testimonials - Masonry Style */}
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.filter(t => !t.featured).map((testimonial, index) => (
            <div 
              key={testimonial.id}
              className="group bg-white p-10 rounded-none shadow-lg hover:shadow-2xl transition-all duration-500 border border-stone-100 hover:border-stone-300 relative overflow-hidden"
            >
              {/* Decorative corner accent */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-stone-900 to-stone-700 opacity-5 group-hover:opacity-10 transition-opacity duration-500 rounded-bl-full"></div>
              
              {/* Quote Icon */}
              <div className="mb-6 opacity-20">
                <svg className="w-10 h-10 text-stone-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                </svg>
              </div>

              {/* Rating */}
              <div className="mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-amber-400 text-lg">★</span>
                ))}
              </div>

              {/* Quote */}
              <p className="text-lg text-gray-700 mb-8 leading-relaxed font-light italic">
                "{testimonial.quote}"
              </p>

              {/* Author Info */}
              <div className="flex items-center gap-4 pt-6 border-t border-stone-100">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-stone-200 group-hover:border-stone-400 transition-colors duration-300"
                />
                <div>
                  <h4 className="text-base font-medium text-gray-900 mb-1">{testimonial.name}</h4>
                  <p className="text-xs text-gray-500 font-light mb-1">{testimonial.role}</p>
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                    </svg>
                    <span>{testimonial.location}</span>
                  </div>
                </div>
              </div>

              {/* Collection Tag */}
              <div className="absolute bottom-4 right-6">
                <span className="text-xs font-light tracking-widest uppercase text-stone-400 bg-stone-50 px-3 py-1 rounded-full">
                  {testimonial.collection}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Carousel Hint - Bottom Navigation */}
        <div className="mt-16 flex items-center justify-center gap-4">
          <button className="w-12 h-12 rounded-full border border-stone-300 flex items-center justify-center hover:bg-stone-900 hover:text-white hover:border-stone-900 transition-all duration-300 group">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7"/>
            </svg>
          </button>
          
          <div className="flex gap-2">
            <button className="w-2 h-2 rounded-full bg-stone-900 transition-all duration-300"></button>
            <button className="w-2 h-2 rounded-full bg-stone-300 hover:bg-stone-500 transition-all duration-300"></button>
            <button className="w-2 h-2 rounded-full bg-stone-300 hover:bg-stone-500 transition-all duration-300"></button>
            <button className="w-2 h-2 rounded-full bg-stone-300 hover:bg-stone-500 transition-all duration-300"></button>
          </div>
          
          <button className="w-12 h-12 rounded-full border border-stone-300 flex items-center justify-center hover:bg-stone-900 hover:text-white hover:border-stone-900 transition-all duration-300 group">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7"/>
            </svg>
          </button>
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center">
          <p className="text-sm text-gray-500 font-light mb-6 tracking-wide">Join our community of elegant individuals</p>
          <button className="bg-stone-900 text-white px-10 py-4 rounded-none hover:bg-stone-800 transition-all duration-300 text-sm tracking-widest uppercase font-light shadow-lg hover:shadow-xl">
            Book Your Consultation
          </button>
        </div>
      </div>
    </section>
  );
}
