'use client'
import { useState } from 'react'

export default function Pricing() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-900 mb-4">Membership Plans</h2>
          <p className="text-xl text-gray-600">Choose the perfect plan for your luxury fashion journey</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Essential Plan */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200 hover:shadow-2xl transition-shadow duration-300">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Essential</h3>
              <p className="text-gray-600 mb-6">Perfect for fashion enthusiasts</p>
              <div className="text-5xl font-bold text-gray-900 mb-2">$29</div>
              <div className="text-gray-600">per month</div>
            </div>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-start">
                <span className="text-green-500 mr-3 text-xl">✓</span>
                <span className="text-gray-700">Access to seasonal collections</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-3 text-xl">✓</span>
                <span className="text-gray-700">Monthly style newsletter</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-3 text-xl">✓</span>
                <span className="text-gray-700">10% discount on all purchases</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-3 text-xl">✓</span>
                <span className="text-gray-700">Free standard shipping</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-3 text-xl">✓</span>
                <span className="text-gray-700">Basic styling consultation</span>
              </li>
            </ul>
            
            <button className="w-full bg-gray-900 hover:bg-gray-800 text-white py-4 rounded-lg font-semibold transition-colors duration-300">
              Choose Essential
            </button>
          </div>

          {/* Premium Plan - Featured */}
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl shadow-2xl p-8 border-4 border-blue-500 transform md:scale-105 relative">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-gray-900 px-6 py-2 rounded-full font-bold text-sm">
              MOST POPULAR
            </div>
            
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-white mb-2">Premium</h3>
              <p className="text-blue-100 mb-6">For the discerning fashionista</p>
              <div className="text-5xl font-bold text-white mb-2">$79</div>
              <div className="text-blue-100">per month</div>
            </div>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-start">
                <span className="text-yellow-400 mr-3 text-xl">✓</span>
                <span className="text-white">Everything in Essential</span>
              </li>
              <li className="flex items-start">
                <span className="text-yellow-400 mr-3 text-xl">✓</span>
                <span className="text-white">Early access to new collections</span>
              </li>
              <li className="flex items-start">
                <span className="text-yellow-400 mr-3 text-xl">✓</span>
                <span className="text-white">20% discount on all purchases</span>
              </li>
              <li className="flex items-start">
                <span className="text-yellow-400 mr-3 text-xl">✓</span>
                <span className="text-white">Priority customer support</span>
              </li>
              <li className="flex items-start">
                <span className="text-yellow-400 mr-3 text-xl">✓</span>
                <span className="text-white">Personal stylist consultation (2/month)</span>
              </li>
              <li className="flex items-start">
                <span className="text-yellow-400 mr-3 text-xl">✓</span>
                <span className="text-white">Exclusive members-only events</span>
              </li>
              <li className="flex items-start">
                <span className="text-yellow-400 mr-3 text-xl">✓</span>
                <span className="text-white">Free express shipping worldwide</span>
              </li>
            </ul>
            
            <button className="w-full bg-white hover:bg-gray-100 text-blue-600 py-4 rounded-lg font-bold transition-colors duration-300">
              Choose Premium
            </button>
          </div>

          {/* Elite Plan */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200 hover:shadow-2xl transition-shadow duration-300">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Elite</h3>
              <p className="text-gray-600 mb-6">Ultimate luxury experience</p>
              <div className="text-5xl font-bold text-gray-900 mb-2">$199</div>
              <div className="text-gray-600">per month</div>
            </div>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-start">
                <span className="text-green-500 mr-3 text-xl">✓</span>
                <span className="text-gray-700">Everything in Premium</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-3 text-xl">✓</span>
                <span className="text-gray-700">VIP access to private sales</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-3 text-xl">✓</span>
                <span className="text-gray-700">30% discount on all purchases</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-3 text-xl">✓</span>
                <span className="text-gray-700">Dedicated personal stylist</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-3 text-xl">✓</span>
                <span className="text-gray-700">Complimentary alterations</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-3 text-xl">✓</span>
                <span className="text-gray-700">Invitation to fashion week events</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-3 text-xl">✓</span>
                <span className="text-gray-700">Bespoke wardrobe curation</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-3 text-xl">✓</span>
                <span className="text-gray-700">Concierge service 24/7</span>
              </li>
            </ul>
            
            <button className="w-full bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-700 hover:to-yellow-600 text-white py-4 rounded-lg font-semibold transition-all duration-300">
              Choose Elite
            </button>
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600">All plans include a 14-day money-back guarantee • Cancel anytime</p>
        </div>
      </div>
    </section>
  );
}