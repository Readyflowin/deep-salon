"use client";

import React, { useState } from 'react';
import { 
  Scissors, Star, MapPin, Instagram, Phone, 
  Sparkles, Calendar, Clock, Menu, X, ArrowUpRight, Play 
} from 'lucide-react';

/* --- SALON DATA --- */
const SERVICES = [
  {
    id: 1,
    title: "Nail Artistry",
    price: "Starts ₹999",
    description: "Gel extensions, acrylics, and custom hand-painted art.",
    // Fixed Link: Manicure / Nail Art
    image: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 2,
    title: "Hair Couture",
    price: "Starts ₹2499",
    description: "Smoothing, Global Highlights, Keratin & Botox treatments.",
    // Fixed Link: Hair Salon / Styling
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800" 
  },
  {
    id: 3,
    title: "Bridal Glow",
    price: "Starts ₹15,000",
    description: "HD Makeup, Airbrush, and complete pre-bridal packages.",
    // NEW WORKING LINK: Indian Bridal Makeup (Generic)
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=800" 
  }
];

const REVIEWS = [
  { name: "Priya S.", comment: "Best nail tech in Indore! The finishing is unreal.", stars: 5 },
  { name: "Anjali M.", comment: "My hair never looked this shiny. Deep di is magic!", stars: 5 },
  { name: "Sneha K.", comment: "Booked for my wedding, totally worth the hype.", stars: 5 },
];

export default function SalonWebsite() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Helper to close menu when a link is clicked
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="bg-[#0a0a0a] text-[#Eaeaea] min-h-screen font-sans selection:bg-[#D4AF37] selection:text-black">
      
      {/* --- NAVBAR (Fixed Mobile Header) --- */}
      <nav className="fixed top-0 w-full z-50 bg-[#0a0a0a]/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* Logo */}
          <div className="text-xl md:text-2xl font-serif font-bold tracking-widest text-[#D4AF37]">
            DEEP WADHWA
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8 text-xs font-medium tracking-[0.2em] uppercase text-gray-400">
            <a href="#menu" className="hover:text-[#D4AF37] transition-colors">Services</a>
            <a href="#trends" className="hover:text-[#D4AF37] transition-colors">Trends</a>
            <a href="#artist" className="hover:text-[#D4AF37] transition-colors">Artist</a>
            <button className="bg-[#D4AF37] text-black px-6 py-2 text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors">
              Book Appt
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <button 
            className="md:hidden text-[#D4AF37]" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Dropdown Menu (Visible only when isMenuOpen is true) */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 w-full bg-[#0a0a0a] border-b border-white/10 flex flex-col p-6 gap-6 text-center shadow-2xl animate-in slide-in-from-top-5">
            <a href="#menu" onClick={closeMenu} className="text-sm tracking-widest uppercase hover:text-[#D4AF37]">Services</a>
            <a href="#trends" onClick={closeMenu} className="text-sm tracking-widest uppercase hover:text-[#D4AF37]">Trends</a>
            <a href="#artist" onClick={closeMenu} className="text-sm tracking-widest uppercase hover:text-[#D4AF37]">Artist</a>
            <button className="bg-[#D4AF37] text-black py-4 font-bold uppercase tracking-widest text-xs w-full">
              Book Appointment
            </button>
          </div>
        )}
      </nav>

      {/* --- HERO SECTION (Reel 1) --- */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
        <video 
          autoPlay loop muted playsInline 
          className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale-[30%]"
        >
          <source src="/videos/reel1.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-black/20 to-black/40" />

        <div className="relative z-10 text-center px-4 mt-10">
          <p className="text-[#D4AF37] tracking-[0.4em] text-xs md:text-sm mb-6 uppercase animate-fade-in-up">
            Indore's Premier Beauty Destination
          </p>
          <h1 className="text-5xl md:text-8xl font-serif italic font-light mb-8 leading-tight">
            Elegance <br/> <span className="not-italic font-bold text-white">Redefined.</span>
          </h1>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
             <button className="px-8 py-4 border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black transition-all uppercase tracking-widest text-xs">
               View Service Menu
             </button>
          </div>
        </div>
      </section>

      {/* --- SERVICES GRID --- */}
      <section id="menu" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-16">
          <div>
            <h2 className="text-4xl font-serif italic text-white mb-2">The Menu</h2>
            <p className="text-gray-500 text-sm tracking-wide">CURATED TREATMENTS FOR YOU</p>
          </div>
          <Sparkles className="text-[#D4AF37] animate-pulse" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div key={service.id} className="group cursor-pointer">
              <div className="overflow-hidden mb-6 aspect-[3/4] border border-white/10 relative bg-[#111]">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                />
              </div>
              <div className="flex justify-between items-start border-b border-white/10 pb-4">
                <div>
                  <h3 className="text-xl font-serif mb-1">{service.title}</h3>
                  <p className="text-xs text-gray-500 max-w-[200px]">{service.description}</p>
                </div>
                <span className="text-[#D4AF37] font-mono text-sm">{service.price}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- CINEMATIC BREAK (Reel 2) --- */}
      <section className="h-[50vh] relative overflow-hidden my-12">
         <video 
          autoPlay loop muted playsInline 
          className="absolute inset-0 w-full h-full object-cover fixed-attachment"
        >
          <source src="/videos/reel2.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
           <div className="text-center border border-[#D4AF37] p-8 backdrop-blur-sm bg-black/30 m-4">
             <h2 className="text-3xl md:text-5xl font-serif italic text-white mb-2">The Experience</h2>
             <p className="text-[#D4AF37] tracking-widest text-xs uppercase">Luxury in every detail</p>
           </div>
        </div>
      </section>

      {/* --- TRENDING LOOKS (Reel 3 & 4) --- */}
      <section id="trends" className="py-24 max-w-7xl mx-auto px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-serif mb-2">Trending Now</h2>
          <p className="text-gray-500 text-sm">REAL CLIENT RESULTS</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Reel 3 Card */}
          <div className="relative aspect-[9/16] md:aspect-video group overflow-hidden border border-white/10">
             <video 
              autoPlay loop muted playsInline 
              className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500"
            >
              <source src="/videos/reel3.mp4" type="video/mp4" />
            </video>
            <div className="absolute bottom-4 left-4 bg-black/80 px-4 py-2 flex items-center gap-2 text-xs font-bold tracking-widest">
              <Instagram size={12} /> LATEST HAIR
            </div>
          </div>

          {/* Reel 4 Card */}
          <div className="relative aspect-[9/16] md:aspect-video group overflow-hidden border border-white/10">
             <video 
              autoPlay loop muted playsInline 
              className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500"
            >
              <source src="/videos/reel4.mp4" type="video/mp4" />
            </video>
            <div className="absolute bottom-4 left-4 bg-black/80 px-4 py-2 flex items-center gap-2 text-xs font-bold tracking-widest">
              <Instagram size={12} /> NAIL INSPO
            </div>
          </div>
        </div>
      </section>

      {/* --- ARTIST SHOWCASE --- */}
      <section id="artist" className="py-24 bg-[#0F0F0F]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
           <div className="relative">
              <div className="absolute -top-4 -left-4 w-full h-full border border-[#D4AF37] z-0" />
              {/* Online Image: Professional Artist */}
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800" 
                alt="Deep Wadhwa" 
                className="relative z-10 w-full h-[600px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
           </div>
           
           <div>
             <span className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase mb-4 block">The Artist</span>
             <h2 className="text-5xl font-serif mb-8">Deep Wadhwa</h2>
             <p className="text-gray-400 leading-relaxed mb-8 font-light">
               With a passion for transformation and an eye for detail, Deep has been redefining beauty standards in Indore. 
               Whether it's the precision of nail art or the flow of a perfect hairstyle, her work speaks of luxury and perfection.
             </p>
             <a href="https://instagram.com/nail_and_hair_journeywith_deep" target="_blank" className="inline-flex items-center gap-2 text-sm border-b border-[#D4AF37] pb-1 text-[#D4AF37]">
               FOLLOW ON INSTAGRAM <ArrowUpRight size={14} />
             </a>
           </div>
        </div>
      </section>

      {/* --- FOOTER / LOCATION --- */}
      <footer id="contact" className="pt-24 pb-8 bg-black">
         <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            <div>
               <h2 className="text-6xl font-serif text-[#D4AF37] mb-8">Visit Us.</h2>
               <div className="space-y-6 text-gray-400 font-light">
                  <div className="flex items-start gap-4">
                     <MapPin className="mt-1 text-white" size={20} />
                     <p>Shop No. 12, Elite Tower,<br/>Scheme 54, Indore, MP</p>
                  </div>
                  <div className="flex items-center gap-4">
                     <Phone className="text-white" size={20} />
                     <p>+91 98XXX XXXXX</p>
                  </div>
               </div>
            </div>
            {/* Map Frame */}
            <div className="h-[300px] w-full bg-[#111] relative border border-white/10">
               <iframe 
                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117925.216627!2d75.8!3d22.7!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDQyJzAwLjAiTiA3NcKwNDgnMDAuMCJF!5e0!3m2!1sen!2sin!4v1631234567890!5m2!1sen!2sin" 
                 width="100%" 
                 height="100%" 
                 style={{ border: 0, filter: 'grayscale(100%) invert(92%) contrast(83%)' }} 
                 allowFullScreen 
                 loading="lazy"
               ></iframe>
            </div>
         </div>
         <div className="text-center text-[10px] text-gray-700 uppercase tracking-widest border-t border-white/5 pt-8">
            © 2026 Deep Wadhwa Artistry. All Rights Reserved.
         </div>
      </footer>

    </div>
  );
}