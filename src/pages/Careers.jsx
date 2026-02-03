import React from 'react';
import { FaLaptopCode, FaHeartbeat, FaClock, FaCoffee, FaArrowRight, FaMapMarkerAlt } from 'react-icons/fa';

const Careers = () => {
  
  // Dummy Data for Perks
  const benefits = [
    { icon: FaLaptopCode, title: "Latest Tech Stack", desc: "Work with React, Node.js, AI, and modern cloud infrastructure." },
    { icon: FaClock, title: "Flexible Hours", desc: "We focus on output, not hours. Work when you are most productive." },
    { icon: FaHeartbeat, title: "Health Insurance", desc: "Comprehensive health coverage for you and your family." },
    { icon: FaCoffee, title: "Unlimited Coffee", desc: "Well-stocked pantry and free snacks at our HQ." },
  ];

  // Dummy Data for Jobs
  const openPositions = [
    { 
      id: 1, 
      role: "Senior Frontend Engineer", 
      dept: "Engineering", 
      type: "Full-time", 
      location: "Bangalore / Remote" 
    },
    { 
      id: 2, 
      role: "Backend Developer (Node.js)", 
      dept: "Engineering", 
      type: "Full-time", 
      location: "Gurgaon" 
    },
    { 
      id: 3, 
      role: "Product Designer (UI/UX)", 
      dept: "Design", 
      type: "Full-time", 
      location: "Remote" 
    },
    { 
      id: 4, 
      role: "Marketing Manager", 
      dept: "Growth", 
      type: "Full-time", 
      location: "Mumbai" 
    },
  ];

  return (
    <div className="bg-gray-950 min-h-screen font-sans overflow-hidden relative z-20 text-white selection:bg-orange-500 selection:text-white">
      
      {/* 1. Hero Section */}
      <div className="relative z-20 py-24 px-6 text-center">
        {/* Background Glow */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-600 rounded-full mix-blend-screen filter blur-[120px] opacity-10 z-10 pointer-events-none"></div>

        <div className="max-w-4xl mx-auto relative z-20">
          <h4 className="text-orange-500 font-bold tracking-widest uppercase mb-4 relative z-20">Careers at SwiggyClone</h4>
          <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight mb-6 relative z-20">
            Build the Future of <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500 relative z-20">Convenience</span>
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto relative z-20 mb-10">
            Join a team of dreamers, doers, and foodies. We are solving complex problems at scale and having fun while doing it.
          </p>
          <button className="bg-white text-gray-900 hover:bg-orange-500 hover:text-white font-bold py-3 px-8 rounded-full transition-all duration-300 relative z-20">
            View Open Roles
          </button>
        </div>
      </div>

      {/* 2. Perks & Benefits (Glass Cards) */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 relative z-20">
        <h2 className="text-3xl font-bold text-white mb-12 text-center relative z-20">Why Join Us?</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-20">
          {benefits.map((item, index) => (
            <div key={index} className="bgcolorCartsCarts p-8 hover:-translate-y-2 transition duration-300 relative z-20 group border border-white/5">
              <item.icon className="text-4xl text-orange-500 mb-6 group-hover:scale-110 transition-transform relative z-20" />
              <h3 className="text-xl font-bold text-white mb-3 relative z-20">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed relative z-20">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Open Positions (List Layout) */}
      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-20 relative z-20">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 relative z-20">
           <h2 className="text-3xl font-bold text-white relative z-20">Current Openings</h2>
           <p className="text-orange-500 font-medium relative z-20 mt-2 md:mt-0">We are hiring across 3 locations</p>
        </div>

        <div className="space-y-4 relative z-20">
          {openPositions.map((job) => (
            <div key={job.id} className="bgcolorCartsCarts p-6 md:p-8 flex flex-col md:flex-row items-center justify-between hover:border-orange-500/50 transition-all duration-300 group relative z-20">
              
              {/* Job Info */}
              <div className="text-center md:text-left mb-4 md:mb-0 relative z-20">
                <h3 className="text-xl font-bold text-white mb-1 group-hover:text-orange-400 transition-colors relative z-20">{job.role}</h3>
                <div className="flex flex-wrap justify-center md:justify-start gap-3 text-sm text-gray-400 relative z-20">
                  <span className="bg-white/5 px-3 py-1 rounded-full relative z-20">{job.dept}</span>
                  <span className="bg-white/5 px-3 py-1 rounded-full relative z-20">{job.type}</span>
                  <span className="flex items-center gap-1 relative z-20"><FaMapMarkerAlt className="text-orange-500 relative z-20" /> {job.location}</span>
                </div>
              </div>

              {/* Apply Button */}
              <button className="flex items-center gap-2 text-white font-semibold group-hover:translate-x-1 transition-transform relative z-20">
                Apply Now <FaArrowRight className="text-orange-500 relative z-20" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Footer CTA */}
      <div className="text-center py-20 px-6 relative z-20">
         <h2 className="text-2xl font-bold text-white mb-4 relative z-20">Didn't find the right role?</h2>
         <p className="text-gray-400 mb-6 relative z-20">
           We are always looking for exceptional talent. Drop your resume at <span className="text-orange-500 cursor-pointer hover:underline relative z-20">careers@swiggyclone.com</span>
         </p>
      </div>

    </div>
  );
};

export default Careers;