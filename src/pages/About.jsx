import React from 'react';
import { FaUtensils, FaMotorcycle, FaUsers, FaCity } from 'react-icons/fa';

const About = () => {
  return (
    // Main Container Dark Rakha hai taki Glass Effect Dikhe
    <div className="bg-gray-950 min-h-screen font-sans overflow-hidden relative z-20 text-white selection:bg-orange-500 selection:text-white">
      
      {/* 1. Hero Section */}
      <div className="relative z-20 py-24 px-6">
        {/* Background Blob for Glow Effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-orange-600 rounded-full mix-blend-screen filter blur-[100px] opacity-20 z-10 pointer-events-none"></div>

        <div className="max-w-4xl mx-auto text-center relative z-20">
          <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight mb-6 relative z-20">
            Delivering Happiness, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500 relative z-20">One Meal at a Time.</span>
          </h1>
          <p className="text-lg md:text-2xl text-gray-400 leading-relaxed max-w-2xl mx-auto relative z-20">
            India's leading tech-first delivery platform. Changing the way the nation eats, one order at a time.
          </p>
        </div>
      </div>

      {/* 2. Mission Section */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-20">
          
          {/* Glass Card for Text */}
          <div className="bgcolorCarts p-8 md:p-10 space-y-6 relative z-20">
            <h4 className="text-orange-400 font-bold uppercase tracking-widest text-sm relative z-20">Our Mission</h4>
            <h2 className="text-3xl md:text-4xl font-bold text-white relative z-20">
              Elevating the quality of life for the urban consumer
            </h2>
            <p className="text-gray-300 leading-relaxed text-lg relative z-20">
              We started with a simple idea: to make food ordering seamless and fast. Today, we are an ecosystem that empowers restaurants, delivery partners, and customers.
            </p>
            <p className="text-gray-300 leading-relaxed text-lg relative z-20">
              Our technology connects millions of customers with hundreds of thousands of restaurants, delivering fresh food in minutes.
            </p>
          </div>
          
          {/* Image */}
          <div className="relative z-20 group">
            <div className="absolute inset-0 bg-orange-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500 relative z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1632&q=80" 
              alt="Our Mission" 
              className="rounded-2xl shadow-2xl relative z-20 w-full h-[400px] object-cover transform transition duration-500 group-hover:scale-[1.02]"
            />
          </div>
        </div>
      </div>

      {/* 3. Stats Section (Glass Cards) */}
      <div className="relative z-20 py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-20">
          <div className="text-center mb-16 relative z-20">
            <h2 className="text-3xl md:text-4xl font-bold text-white relative z-20">Our Impact</h2>
            <p className="text-gray-400 mt-2 relative z-20">The scale at which we operate</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 relative z-20">
            {/* Stat Cards with .bgcolorCarts */}
            {[
              { icon: FaCity, count: "500+", label: "Cities" },
              { icon: FaUtensils, count: "200k+", label: "Restaurants" },
              { icon: FaMotorcycle, count: "3.5L+", label: "Delivery Partners" },
              { icon: FaUsers, count: "50M+", label: "Happy Customers" }
            ].map((stat, index) => (
              <div key={index} className="bgcolorCarts p-6 text-center hover:bg-white/10 transition duration-300 relative z-20 group">
                <stat.icon className="text-4xl text-orange-500 mx-auto mb-4 group-hover:scale-110 transition-transform relative z-20" />
                <h3 className="text-3xl font-bold text-white relative z-20">{stat.count}</h3>
                <p className="text-gray-400 font-medium relative z-20">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4. Values Section */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 relative z-20">
          <div className="text-center mb-16 relative z-20">
            <h2 className="text-3xl font-bold text-white relative z-20">What We Stand For</h2>
            <div className="w-20 h-1 bg-orange-500 mx-auto mt-4 rounded-full relative z-20"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-20">
            {/* Value Cards with .bgcolorCarts */}
            {[
              { title: "Customer First", desc: "Every decision we make is centered around the customer's convenience and satisfaction." },
              { title: "Innovation", desc: "Pushing boundaries with live tracking, 10-minute delivery, and AI-driven recommendations." },
              { title: "Integrity", desc: "Doing the right thing, even when no one is watching. Transparency is our core strength." }
            ].map((value, index) => (
              <div key={index} className="bgcolorCarts p-8 hover:-translate-y-2 transition duration-300 relative z-20">
                 <h3 className="text-xl font-bold text-orange-400 mb-4 relative z-20">{value.title}</h3>
                 <p className="text-gray-300 leading-relaxed relative z-20">
                   {value.desc}
                 </p>
              </div>
            ))}
          </div>
      </div>

      {/* 5. Join Journey Banner */}
      <div className="relative z-20 py-20 px-6 text-center">
        <div className="bgcolorCarts max-w-4xl mx-auto p-12 relative z-20">
           <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 relative z-20">Ready to shape the future?</h2>
           <p className="text-gray-300 mb-8 text-lg relative z-20">
             Join our team of dreamers and doers. Let's build something incredible together.
           </p>
           <button className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold py-3 px-10 rounded-full transition-all transform hover:scale-105 shadow-lg relative z-20">
             View Openings
           </button>
        </div>
      </div>

    </div>
  );
};

export default About;