import React from "react";
import logo from "../assets/logo.png";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-16 px-6 md:px-12 font-jost">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand & About */}
        <div className="space-y-4">
          <h2 className="text-2xl md:text-3xl font-bold">
            <img width={70} src={logo} alt="Footwear Hub Logo" />
          </h2>
          <p className="text-gray-400 text-sm md:text-base">
            Premium quality footwear for every occasion. Step into style and comfort with our latest collection.
          </p>
        </div>

 
        {/* Quick Links */}
        <div className="space-y-3">
          <h3 className="font-semibold text-lg">Quick Links</h3>
          <ul className="space-y-2 text-gray-400">
            <li className="hover:text-white transition-colors cursor-pointer">Home</li>
            <li className="hover:text-white transition-colors cursor-pointer">Shop</li>
            <li className="hover:text-white transition-colors cursor-pointer">About Us</li>
            <li className="hover:text-white transition-colors cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Social & Newsletter */}
        <div className="space-y-4">
  <h3 className="font-semibold text-lg">Stay Connected</h3>
  <div className="flex gap-3">
    <a
      href="https://www.facebook.com/asifm13579"
      target="_blank"
      rel="noopener noreferrer"
    >
      <img
        src="https://cdn-icons-png.flaticon.com/512/733/733547.png"
        alt="facebook"
        className="w-6 h-6 cursor-pointer hover:opacity-80 transition-opacity"
      />
    </a>
    <a
      href="https://www.instagram.com/c_r_y_s_t_a_l_.shoes?fbclid=IwY2xjawREuw1leHRuA2FlbQIxMABicmlkETFHdzl0MGxyOG40bE85cHFQc3J0YwZhcHBfaWQQMjIyMDM5MTc4ODIwMDg5MgABHiNHcoOhVdQ2hzzD4Oh9kXDHmVnCNHuvFH3W-5uhUUpDP9JdOQ9MjpqZE5mc_aem_aNn06AzMnb0v0XhHyjqDKw"
      target="_blank"
      rel="noopener noreferrer"
    >
      <img
        src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png"
        alt="instagram"
        className="w-6 h-6 cursor-pointer hover:opacity-80 transition-opacity"
      />
    </a>
    <a
      href="https://www.twitter.com/YourPage"
      target="_blank"
      rel="noopener noreferrer"
    >
      <img
        src="https://cdn-icons-png.flaticon.com/512/733/733579.png"
        alt="twitter"
        className="w-6 h-6 cursor-pointer hover:opacity-80 transition-opacity"
      />
    </a>
  </div>

  <div>
    <p className="text-gray-400 mb-2">Subscribe to our newsletter</p>
    <div className="flex">
      <input
        type="email"
        placeholder="Your email"
        className="w-full px-3 py-2 rounded-l-md border border-gray-700 bg-gray-800 text-white placeholder-gray-400 focus:outline-none"
      />
      <button className="bg-blue-600 px-4 py-2 rounded-r-md hover:bg-blue-500 transition-colors">
        Subscribe
      </button>
    </div>
  </div>
</div>

               {/* Location */}
               <div className="space-y-3">
          <h3 className="font-semibold text-lg">Our Location</h3>
          <div className="w-full h-40 md:h-48 rounded-xl overflow-hidden border border-gray-700">
            <iframe
              title="Footwear Hub Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3321.7358054564174!2d73.06341988753148!3d33.63809160451251!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38df9520984cb78b%3A0xb632b32a584601f3!2sB%20B%20C%20B!5e0!3m2!1sen!2s!4v1775753717035!5m2!1sen!2s"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        
        </div>

      </div>

      {/* Footer Bottom */}
      <div className="mt-10 border-t border-gray-800 pt-6 text-gray-500 text-sm text-center">
        &copy; {new Date().getFullYear()} Footwear Hub. All rights reserved.
      </div>
    </footer>
  );
}