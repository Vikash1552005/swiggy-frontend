import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn, FaGooglePlay, FaApple, FaHeart } from 'react-icons/fa';
import { useAuth } from "../context/AuthContext";

const Footer = () => {
  const { token } = useAuth();


      if (!token) return null;

  const companyLinks = [
    { name: "About Us", path: "/about" },
    { name: "Team", path: "/team" },
    { name: "Careers", path: "/careers" },
    { name: "Swiggy Blog", path: "/blog" },
    { name: "Bug Bounty", path: "/bug-bounty" },
    { name: "Swiggy One", path: "/swiggy-one" },
    { name: "Swiggy Corporate", path: "/corporate" },
    { name: "Swiggy Instamart", path: "/instamart" },
  ];

  const legalLinks = [
    { name: "Help & Support", path: "/support" },
    { name: "Partner with us", path: "/partner" },
    { name: "Ride with us", path: "/ride" },
    { name: "Terms & Conditions", path: "/terms" },
    { name: "Cookie Policy", path: "/cookies" },
    { name: "Privacy Policy", path: "/privacy" },
  ];

  return (
    <footer className=" ">

        <div className='bgcolor text-gray-300 py-12 font-sans relative z-20 border-t border-gray-800 overflow-hidden'>
            <div className="max-w-7xl  mx-auto px-6 lg:px-8 relative z-20">
        
        {/* Top Section: 4 Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12 relative z-20">
          
          {/* Column 1: Brand & Copyright */}
          <div className="space-y-5 relative z-20">
            <div className="relative z-20">
              <h2 className="text-3xl font-extrabold text-white tracking-tighter relative z-20">SwiggyClone</h2>
              <p className="text-sm text-gray-500 mt-2 relative z-20">© 2026 Bundl Technologies Pvt. Ltd</p>
            </div>
            
            {/* Social Icons */}
            <div className="flex space-x-3 relative z-20">
              {[FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn].map((Icon, idx) => (
                <a key={idx} href="#" className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-orange-500 hover:text-white transition-all duration-300 transform hover:scale-110 relative z-20 cursor-pointer">
                  <Icon className="text-sm relative z-20" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Company */}
          <div className="relative z-20">
            <h3 className="text-white font-bold text-lg mb-5 relative z-20">Company</h3>
            <ul className="space-y-3 relative z-20">
              {companyLinks.map((link, idx) => (
                <li key={idx} className="relative z-20">
                  <Link to={link.path} className="text-gray-400 hover:text-orange-500 hover:font-medium transition-colors duration-200 relative z-20 block text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Legal & Contact */}
          <div className="relative z-20">
            <h3 className="text-white font-bold text-lg mb-5 relative z-20">Contact & Legal</h3>
            <ul className="space-y-3 relative z-20">
              {legalLinks.map((link, idx) => (
                <li key={idx} className="relative z-20">
                  <Link to={link.path} className="text-gray-400 hover:text-orange-500 hover:font-medium transition-colors duration-200 relative z-20 block text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: App Buttons */}
          <div className="relative z-20">
            <h3 className="text-white font-bold text-lg mb-5 relative z-20">Experience App</h3>
            <div className="flex flex-col space-y-3 relative z-20">
              <button className="bg-gray-900 border border-gray-600 hover:border-white text-white py-2 px-4 rounded-lg flex items-center w-full max-w-[180px] transition-all duration-300 hover:shadow-lg relative z-20 cursor-pointer group">
                <FaGooglePlay className="text-2xl mr-3 text-gray-400 group-hover:text-white transition-colors relative z-20" />
                <div className="text-left relative z-20">
                  <p className="text-[10px] uppercase font-semibold text-gray-400 relative z-20 leading-none">Get it on</p>
                  <p className="text-sm font-bold relative z-20 leading-tight">Google Play</p>
                </div>
              </button>
              
              <button className="bg-gray-900 border border-gray-600 hover:border-white text-white py-2 px-4 rounded-lg flex items-center w-full max-w-[180px] transition-all duration-300 hover:shadow-lg relative z-20 cursor-pointer group">
                <FaApple className="text-3xl mr-3 text-gray-400 group-hover:text-white transition-colors relative z-20" />
                <div className="text-left relative z-20">
                  <p className="text-[10px] uppercase font-semibold text-gray-400 relative z-20 leading-none">Download on the</p>
                  <p className="text-sm font-bold relative z-20 leading-tight">App Store</p>
                </div>
              </button>
            </div>
          </div>

        </div>

        {/* Divider Line */}
        <div className="border-t border-gray-800 my-8 relative z-20"></div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 relative z-20">
          <p className="mb-2 md:mb-0 relative z-20">
             SwiggyClone is a registered trademark of Bundl Technologies Pvt. Ltd.
          </p>
          <div className="flex items-center space-x-2 relative z-20">
            <span className="relative z-20">Made with</span>
            <FaHeart className="text-orange-500 relative z-20 animate-pulse mx-1" />
            <span className="relative z-20">in India</span>
          </div>
        </div>
        
      </div>

        </div>
      
    </footer>
  );
};

export default Footer;