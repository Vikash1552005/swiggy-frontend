import React from 'react';
import { FaLinkedinIn, FaTwitter, FaGithub, FaBriefcase } from 'react-icons/fa';

const Team = () => {
  
  // Real World Dummy Data for Leaders
  const leaders = [
    {
      name: "Vikash Kumar",
      role: "Founder & CEO",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      bio: "Visionary leader with 10+ years in FoodTech. Believes in code, coffee, and customer obsession."
    },
    {
      name: "Aditi Sharma",
      role: "Chief Technology Officer",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      bio: "Architecting scalable systems. Ex-Google. Love building systems that handle millions of requests."
    },
    {
      name: "Rahul Verma",
      role: "Head of Product",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      bio: "Turning user needs into features. Obsessed with UI/UX and smooth user journeys."
    },
    {
      name: "Sneha Gupta",
      role: "Head of Operations",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      bio: "Ensuring 10-minute delivery is a reality, not just a promise. Logistics expert."
    }
  ];

  // Dummy Data for Core Team
  const teamMembers = [
    { name: "Arjun Singh", role: "Senior Backend Dev", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80" },
    { name: "Priya Mehta", role: "Lead Frontend Dev", img: "https://images.unsplash.com/photo-1598550874175-4d7112ee7f38?auto=format&fit=crop&w=800&q=80" },
    { name: "Rohan Das", role: "DevOps Engineer", img: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&q=80" },
    { name: "Kavya Iyer", role: "UI/UX Designer", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80" }
  ];

  return (
    <div className="bg-gray-950 min-h-screen font-sans overflow-hidden relative z-20 text-white selection:bg-orange-500 selection:text-white">
      
      {/* 1. Hero Section */}
      <div className="relative z-20 py-24 px-6 text-center">
        {/* Background Glow */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-orange-600 rounded-full mix-blend-screen filter blur-[120px] opacity-10 z-10 pointer-events-none"></div>

        <div className="max-w-4xl mx-auto relative z-20">
          <h4 className="text-orange-500 font-bold tracking-widest uppercase mb-4 relative z-20">The Dream Team</h4>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 relative z-20">
            Meet the Minds Behind <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500 relative z-20">The Magic</span>
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto relative z-20">
            We are a group of passionate engineers, designers, and foodies working together to build the future of convenience.
          </p>
        </div>
      </div>

      {/* 2. Leadership Grid (Bade Glass Cards) */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-20 relative z-20">
        <h2 className="text-2xl font-bold text-white mb-10 relative z-20 pl-4 border-l-4 border-orange-500">Leadership</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-20">
          {leaders.map((leader, index) => (
            <div key={index} className="bgcolorCarts p-8 flex flex-col md:flex-row items-center gap-8 hover:bg-white/5 transition duration-300 relative z-20 group">
              
              {/* Image with Glow Border */}
              <div className="relative z-20 flex-shrink-0">
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-full p-1 bg-gradient-to-tr from-orange-500 to-transparent relative z-20">
                  <img 
                    src={leader.image} 
                    alt={leader.name} 
                    className="w-full h-full object-cover rounded-full border-4 border-gray-900 relative z-20"
                  />
                </div>
              </div>

              {/* Text Info */}
              <div className="text-center md:text-left relative z-20">
                <h3 className="text-2xl font-bold text-white mb-1 relative z-20">{leader.name}</h3>
                <p className="text-orange-400 font-medium mb-3 relative z-20">{leader.role}</p>
                <p className="text-gray-400 text-sm leading-relaxed mb-4 relative z-20">
                  {leader.bio}
                </p>
                
                {/* Social Icons */}
                <div className="flex justify-center md:justify-start space-x-4 relative z-20">
                  <a href="#" className="text-gray-400 hover:text-white transition relative z-20"><FaLinkedinIn /></a>
                  <a href="#" className="text-gray-400 hover:text-white transition relative z-20"><FaTwitter /></a>
                  <a href="#" className="text-gray-400 hover:text-white transition relative z-20"><FaGithub /></a>
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* 3. Core Team Grid (Chote Glass Cards) */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-24 relative z-20">
        <h2 className="text-2xl font-bold text-white mb-10 relative z-20 pl-4 border-l-4 border-orange-500">The Builders</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-20">
          {teamMembers.map((member, index) => (
            <div key={index} className="bgcolorCarts p-6 text-center hover:-translate-y-2 transition duration-300 relative z-20 group">
              <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden border-2 border-orange-500/50 relative z-20">
                <img src={member.img} alt={member.name} className="w-full h-full object-cover relative z-20" />
              </div>
              <h3 className="text-lg font-bold text-white relative z-20">{member.name}</h3>
              <p className="text-gray-400 text-sm mb-4 relative z-20">{member.role}</p>
              
              <div className="flex justify-center space-x-3 text-sm relative z-20">
                  <a href="#" className="text-gray-500 hover:text-orange-500 transition relative z-20"><FaLinkedinIn /></a>
                  <a href="#" className="text-gray-500 hover:text-orange-500 transition relative z-20"><FaGithub /></a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Hiring Banner */}
      <div className="bg-orange-600 py-16 relative z-20">
        <div className="max-w-5xl mx-auto px-6 text-center relative z-20">
          <FaBriefcase className="text-4xl text-white mx-auto mb-4 opacity-80 relative z-20" />
          <h2 className="text-3xl font-bold text-white mb-4 relative z-20">We are Hiring!</h2>
          <p className="text-orange-100 text-lg mb-8 relative z-20">
            Do you love solving complex problems? Come join us and help build the next generation of food delivery.
          </p>
          <button className="bg-white text-orange-600 font-bold py-3 px-8 rounded-full hover:bg-gray-100 transition shadow-lg relative z-20">
            See Open Positions
          </button>
        </div>
      </div>

    </div>
  );
};

export default Team;