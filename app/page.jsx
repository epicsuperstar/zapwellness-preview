'use client';

import React from 'react';
import { MessageCircle, Star, Users, MapPin } from 'lucide-react';

export default function Home() {
  const whatsappLink = 'https://wa.me/+6594767594';

  const testimonials = [
    {
      name: 'Wang',
      role: 'TCM Massage Owner, Beauty World',
      quote: 'I was able to get 2 slots filled in one week, impressed with the results',
      avatar: 'W',
    },
    {
      name: 'Sherwin',
      role: 'Zap User',
      quote: 'Interesting concept which introduces me to new therapists and masseurs as a good deal. Ive introduced it to my family and friends',
      avatar: 'S',
    },
  ];

  const stats = [
    { icon: Users, label: 'Studios Active', value: '50+' },
    { icon: Star, label: 'Avg Rating', value: '4.8' },
    { icon: MapPin, label: 'Across Singapore', value: '✓' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-orange-50 to-white">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 md:px-12 bg-transparent sticky top-0 z-50 border-b border-orange-100/50">
        <div className="text-2xl font-display font-bold text-zap-text">
          zap<span className="text-zap-action">wellness</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a href="#" className="text-zap-text-secondary hover:text-zap-text text-sm font-medium">For Studios</a>
          <a href="#" className="text-zap-text-secondary hover:text-zap-text text-sm font-medium">For Therapists</a>
          <a href="#" className="text-zap-text-secondary hover:text-zap-text text-sm font-medium">More</a>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-5 py-2 border-2 border-zap-action text-zap-action rounded-full font-semibold hover:bg-zap-action/5 transition text-sm">
            Join Studio
          </button>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="px-5 py-2 bg-zap-action text-white rounded-full font-semibold hover:bg-zap-action/90 transition text-sm">
            Get Started
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-6 md:px-12 py-16 md:py-24 overflow-hidden">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="font-display text-5xl md:text-6xl font-bold text-zap-text leading-tight">
                Turn Dead Hours Into Revenue
              </h1>
              <p className="text-lg md:text-xl text-zap-text-secondary leading-relaxed">
                Connect with clients seeking last-minute bookings. Fill your empty slots instantly through WhatsApp. No commission. No complicated systems. Just real bookings, real money.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 py-8 border-y border-orange-200/50">
              {stats.map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <div key={idx} className="text-center">
                    <Icon className="text-zap-action mx-auto mb-2" size={20} />
                    <p className="text-2xl font-bold text-zap-text">{stat.value}</p>
                    <p className="text-xs text-zap-text-secondary mt-1">{stat.label}</p>
                  </div>
                );
              })}
            </div>

            {/* CTA */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-zap-action text-white rounded-full font-semibold hover:bg-zap-action/90 transition-all text-lg shadow-lg hover:shadow-xl"
            >
              <MessageCircle size={20} />
              Get Started on WhatsApp
            </a>

            {/* App Store Coming Soon */}
            <div className="pt-4 space-y-3">
              <p className="text-xs text-zap-text-faint font-medium">iOS & Android Apps Coming Soon</p>
              <div className="flex gap-3">
                <div className="h-10 bg-gray-200 rounded-lg px-4 py-2 flex items-center text-xs text-gray-600 font-semibold">
                  Google Play
                </div>
                <div className="h-10 bg-gray-200 rounded-lg px-4 py-2 flex items-center text-xs text-gray-600 font-semibold">
                  App Store
                </div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative hidden md:block">
            <div className="relative w-full aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/hero-massage.jpg"
                alt="Professional massage therapist"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-6 md:px-12 py-20 md:py-24 bg-white border-y border-zap-divider/20">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="h2">Trusted by Studios Across Singapore</h2>
            <p className="text-zap-text-secondary mt-4">Real results from real businesses</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="card border border-zap-divider/20">
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="fill-zap-action text-zap-action" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-zap-text-secondary mb-6 italic leading-relaxed">
                  "{testimonial.quote}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-zap-action/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="font-mono font-bold text-zap-action text-sm">{testimonial.avatar}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-zap-text">{testimonial.name}</p>
                    <p className="text-xs text-zap-text-faint">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 md:px-12 py-16 md:py-20 bg-gradient-to-r from-orange-100 to-orange-50">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <div>
            <h2 className="h2">Ready to fill your open slots?</h2>
            <p className="text-zap-text-secondary mt-4 text-lg">Join studios across Singapore booking real clients in minutes.</p>
          </div>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-zap-action text-white rounded-full font-semibold hover:bg-zap-action/90 transition-all text-lg"
          >
            <MessageCircle size={20} />
            Start Now on WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}
