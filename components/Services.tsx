'use client';

import React, { useState } from 'react';
import { Sparkles, Crown, Heart, Star, Scissors, Palette, Award, TrendingUp, Camera, ShoppingBag, Gem, Wand2 } from 'lucide-react';

const Services = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const categories = [
    { id: 'all', label: 'All Collections' },
    { id: 'womens', label: "Women's Wear" },
    { id: 'accessories', label: 'Accessories' },
    { id: 'shoes', label: 'Shoes' },
    { id: 'bags', label: 'Bags' },
  ];

  const collections = [
    {
      id: 1,
      category: 'womens',
      title: 'Ethereal Evening',
      designer: 'Maison Lumière',
      image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=800&q=80',
      price: 'From $2,400',
      featured: true,
    },
    {
      id: 2,
      category: 'accessories',
      title: 'Diamond Heritage',
      designer: 'Atelier Précieux',
      image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80',
      price: 'From $890',
      featured: false,
    },
    {
      id: 3,
      category: 'shoes',
      title: 'Velvet Noir',
      designer: 'Chaussure Élégante',
      image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=80',
      price: 'From $1,200',
      featured: true,
    },
    {
      id: 4,
      category: 'bags',
      title: 'Signature Clutch',
      designer: 'Maroquinerie Royale',
      image: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=800&q=80',
      price: 'From $3,200',
      featured: false,
    },
    {
      id: 5,
      category: 'womens',
      title: 'Spring Bloom',
      designer: 'Fleur Couture',
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80',
      price: 'From $1,800',
      featured: false,
    },
    {
      id: 6,
      category: 'accessories',
      title: 'Golden Hour',
      designer: 'Bijoux Moderne',
      image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80',
      price: 'From $650',
      featured: true,
    },
  ];

  const services = [
    {
      icon: Crown,
      title: 'Bespoke Tailoring',
      description: 'Custom-fitted garments crafted by master tailors',
      color: 'rose',
    },
    {
      icon: Palette,
      title: 'Personal Styling',
      description: 'Curated looks designed for your unique aesthetic',
      color: 'amber',
    },
    {
      icon: Camera,
      title: 'Lookbook Sessions',
      description: 'Professional photography for your wardrobe',
      color: 'purple',
    },
    {
      icon: Wand2,
      title: 'Style Consultations',
      description: 'Expert guidance on trends and timeless pieces',
      color: 'pink',
    },
  ];

  const filteredCollections = activeFilter === 'all' 
    ? collections 
    : collections.filter(item => item.category === activeFilter);

  return (
    <div className="bg-gradient-to-br from-neutral-50 via-rose-50/30 to-amber-50/20 min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[85vh] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&q=80" 
          alt="Seasonal Collection"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-8 w-full">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-6">
                <Sparkles className="w-8 h-8 text-amber-300" />
                <span className="text-amber-200 tracking-[0.3em] text-sm font-light uppercase">Spring/Summer 2024</span>
              </div>
              <h1 className="text-7xl font-light text-white mb-6 leading-tight">
                Atelier Luxe
                <span className="block text-5xl mt-2 font-serif italic text-rose-200">Seasonal Collection</span>
              </h1>
              <p className="text-xl text-gray-200 mb-8 font-light leading-relaxed max-w-lg">
                Discover our curated selection of haute couture pieces, meticulously crafted to embody elegance and sophistication.
              </p>
              <button className="group bg-white text-gray-900 px-10 py-4 rounded-none font-light tracking-wider uppercase text-sm hover:bg-rose-500 hover:text-white transition-all duration-300 flex items-center gap-3">
                Explore Collection
                <TrendingUp className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </div>
          </div>
        </div>
        
        {/* Floating Stats */}
        <div className="absolute bottom-12 right-12 z-20 flex gap-6">
          <div className="bg-white/95 backdrop-blur-sm px-8 py-6 rounded-sm">
            <div className="text-4xl font-light text-gray-900 mb-1">150+</div>
            <div className="text-sm text-gray-600 tracking-wide uppercase font-light">Exclusive Pieces</div>
          </div>
          <div className="bg-white/95 backdrop-blur-sm px-8 py-6 rounded-sm">
            <div className="text-4xl font-light text-gray-900 mb-1">24</div>
            <div className="text-sm text-gray-600 tracking-wide uppercase font-light">Designer Collaborations</div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-rose-300"></div>
            <Star className="w-6 h-6 text-rose-400" />
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-rose-300"></div>
          </div>
          <h2 className="text-5xl font-light text-gray-900 mb-4">
            Atelier <span className="font-serif italic">Services</span>
          </h2>
          <p className="text-gray-600 font-light text-lg max-w-2xl mx-auto">
            Elevate your wardrobe with our exclusive personalized services
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group relative bg-white hover:bg-gradient-to-br hover:from-white hover:to-rose-50/50 p-8 transition-all duration-500 overflow-hidden border border-gray-100 hover:border-rose-200 hover:shadow-2xl hover:shadow-rose-100/50"
            >
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-${service.color}-100/40 to-transparent rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700`}></div>
              <div className="relative">
                <service.icon className={`w-12 h-12 text-${service.color}-400 mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`} />
                <h3 className="text-xl font-light text-gray-900 mb-3 tracking-wide">{service.title}</h3>
                <p className="text-gray-600 font-light leading-relaxed text-sm">{service.description}</p>
              </div>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-rose-400 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>
            </div>
          ))}
        </div>
      </section>

      {/* Product Categories with Filtering */}
      <section className="py-24 max-w-7xl mx-auto px-8">
        <div className="mb-12">
          <h2 className="text-5xl font-light text-gray-900 mb-8">
            Featured <span className="font-serif italic text-rose-500">Collections</span>
          </h2>
          
          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveFilter(category.id)}
                className={`px-8 py-3 rounded-none font-light tracking-wider uppercase text-sm transition-all duration-300 border ${
                  activeFilter === category.id
                    ? 'bg-gray-900 text-white border-gray-900'
                    : 'bg-white text-gray-700 border-gray-200 hover:border-gray-900 hover:text-gray-900'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
          {filteredCollections.map((item, index) => {
            const isLarge = item.featured;
            return (
              <div
                key={item.id}
                className={`group relative overflow-hidden bg-white hover:shadow-2xl hover:shadow-rose-100/50 transition-all duration-700 ${
                  isLarge ? 'md:col-span-4 md:row-span-2' : 'md:col-span-2'
                }`}
              >
                <div className="relative overflow-hidden h-full">
                  <img
                    src={item.image}
                    alt={item.title}
                    className={`w-full object-cover group-hover:scale-110 transition-transform duration-700 ${
                      isLarge ? 'h-full min-h-[600px]' : 'h-[350px]'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Content Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="flex items-center gap-2 mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                      <Gem className="w-4 h-4 text-amber-300" />
                      <span className="text-amber-200 text-xs tracking-[0.2em] uppercase font-light">{item.designer}</span>
                    </div>
                    <h3 className={`text-white mb-2 font-light ${isLarge ? 'text-4xl' : 'text-2xl'}`}>
                      {item.title}
                    </h3>
                    <div className="flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                      <p className="text-rose-300 font-light text-lg">{item.price}</p>
                      <button className="bg-white text-gray-900 px-6 py-2 rounded-none text-sm font-light tracking-wider uppercase hover:bg-rose-500 hover:text-white transition-colors duration-300 flex items-center gap-2">
                        <ShoppingBag className="w-4 h-4" />
                        View
                      </button>
                    </div>
                  </div>

                  {/* Featured Badge */}
                  {item.featured && (
                    <div className="absolute top-6 right-6 bg-amber-400 text-gray-900 px-4 py-2 rounded-none flex items-center gap-2">
                      <Crown className="w-4 h-4" />
                      <span className="text-xs tracking-wider uppercase font-light">Featured</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Lookbook Gallery */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Camera className="w-6 h-6 text-rose-400" />
            </div>
            <h2 className="text-5xl font-light text-gray-900 mb-4">
              Spring <span className="font-serif italic text-rose-500">Lookbook</span>
            </h2>
            <p className="text-gray-600 font-light text-lg max-w-2xl mx-auto">
              Editorial inspiration from our latest collection
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80',
              'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&q=80',
              'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=600&q=80',
              'https://images.unsplash.com/photo-1494955464529-790512c65305?w=600&q=80',
            ].map((img, index) => (
              <div key={index} className="group relative overflow-hidden aspect-[3/4] cursor-pointer">
                <img
                  src={img}
                  alt={`Lookbook ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-rose-500/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                  <Heart className="w-6 h-6 text-white" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Style Guide & Tips */}
      <section className="py-24 max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Scissors className="w-7 h-7 text-rose-400" />
              <span className="text-rose-500 tracking-[0.2em] text-sm font-light uppercase">Expert Guidance</span>
            </div>
            <h2 className="text-5xl font-light text-gray-900 mb-6">
              Personalized Style
              <span className="block font-serif italic text-rose-500 mt-2">Recommendations</span>
            </h2>
            <p className="text-gray-600 font-light text-lg leading-relaxed mb-8">
              Our style consultants provide bespoke recommendations tailored to your body type, personal aesthetic, and lifestyle needs.
            </p>

            <div className="space-y-6">
              {[
                { icon: Award, title: 'Size Guide', desc: 'Perfect fit guaranteed with our detailed measurements' },
                { icon: Palette, title: 'Color Analysis', desc: 'Discover palettes that complement your complexion' },
                { icon: Sparkles, title: 'Styling Tips', desc: 'Expert advice on accessorizing and layering' },
              ].map((tip, index) => (
                <div key={index} className="flex gap-5 group cursor-pointer">
                  <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-rose-100 to-amber-100 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <tip.icon className="w-6 h-6 text-rose-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-light text-gray-900 mb-2 group-hover:text-rose-500 transition-colors duration-300">
                      {tip.title}
                    </h3>
                    <p className="text-gray-600 font-light">{tip.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <button className="mt-10 bg-gray-900 text-white px-10 py-4 rounded-none font-light tracking-wider uppercase text-sm hover:bg-rose-500 transition-colors duration-300 flex items-center gap-3 group">
              Book Consultation
              <Wand2 className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
            </button>
          </div>

          <div className="relative">
            <div className="absolute -top-8 -right-8 w-64 h-64 bg-gradient-to-br from-rose-200/40 to-amber-200/40 rounded-full blur-3xl"></div>
            <img
              src="https://images.unsplash.com/photo-1558769132-cb1aea1f1f57?w=800&q=80"
              alt="Style Consultation"
              className="relative rounded-sm shadow-2xl shadow-rose-100/50 w-full h-[600px] object-cover"
            />
            <div className="absolute -bottom-8 -left-8 bg-white p-8 rounded-sm shadow-xl max-w-xs">
              <div className="flex items-center gap-3 mb-3">
                <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
              </div>
              <p className="text-gray-700 font-light italic mb-3">
                "The personalized styling transformed my entire wardrobe. Absolutely exquisite."
              </p>
              <p className="text-sm text-gray-500 font-light">— Charlotte R.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-gray-900 via-rose-900 to-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-rose-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-500 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-4xl mx-auto px-8 text-center relative z-10">
          <Crown className="w-16 h-16 text-amber-300 mx-auto mb-6" />
          <h2 className="text-5xl font-light text-white mb-6">
            Join Our <span className="font-serif italic text-rose-300">VIP Circle</span>
          </h2>
          <p className="text-gray-300 font-light text-lg mb-10 leading-relaxed max-w-2xl mx-auto">
            Gain exclusive access to private collections, early launches, and personalized shopping experiences.
          </p>
          <button className="bg-white text-gray-900 px-12 py-4 rounded-none font-light tracking-[0.2em] uppercase text-sm hover:bg-rose-400 hover:text-white transition-all duration-300 inline-flex items-center gap-3 group shadow-2xl">
            Become a Member
            <Sparkles className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default Services;