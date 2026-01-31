import { Instagram, Linkedin, X, MessageCircle } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative bg-black/90 text-gray-400 pt-10 pb-10 px-10">
      <div className="glow-4"></div>
      <div className="max-w-6xl  grid grid-cols-1 md:grid-cols-4 gap-14">
        <div className="">
          <div className="flex items-center gap-2">
            <img
              src="/logo.png"
              alt="Auto Wisdom"
              className="w-12 h-8 object-contain"
            />

            <h3
              className="
            text-2xl font-medium
            bg-linear-to-r
            from-[#0b9e72]
            via-[#29cfb4]
            to-[#0ea67f]
            bg-clip-text
            text-transparent
          "
            >
              Auto Wisdom
            </h3>
          </div>

          <p className="text-sm mt-8 leading-relaxed">
            Your trusted partner in automotive knowledge. We provide expert
            insights, maintenance guides, and industry news to help you make
            informed decisions about your vehicle.
          </p>
        </div>

        <div>
          <h4 className="text-white text-lg font-semibold mb-4">Quick Links</h4>

          <ul className="space-y-6 text-sm">
            <li className="hover:text-teal-400 cursoteal-400 transition-colors duration-200">
              Home
            </li>
            <li className="hover:text-teal-400 cursoteal-400 transition-colors duration-200">
              Consult Us
            </li>
            <li className="hover:text-teal-400 cursoteal-400 transition-colors duration-200">
              News & Blogs
            </li>
            <li className="hover:text-teal-400 cursoteal-400 transition-colors duration-200">
              Detailing Studio
            </li>
            <li className="hover:text-teal-400 cursoteal-400 transition-colors duration-200">
              Become a Vendor
            </li>
            <li className="hover:text-teal-400 cursoteal-400 transition-colors duration-200">
              About Us
            </li>
            <li className="hover:text-teal-400 cursoteal-400 transition-colors duration-200">
              FAQs
            </li>
            <li className="hover:text-teal-400 cursoteal-400 transition-colors duration-200">
              Privacy Policy
            </li>
            <li className="hover:text-teal-400 cursoteal-400 transition-colors duration-200">
              Terms of Service
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white text-lg font-semibold mb-4">Follow Us</h4>

          <div className="flex gap-4">
            <Instagram className="cursor-pointer hover:text-teal-400" />
            <Linkedin className="cursor-pointer hover:text-teal-400" />
            <X className="cursor-pointer hover:text-teal-400" />
          </div>
        </div>

        <div>
          <h4 className="text-white text-lg font-semibold mb-4">
            Stay Updated
          </h4>

          <p className="text-sm mb-4">
            Subscribe to our newsletter for the latest automotive insights and
            maintenance tips.
          </p>

          <div className="flex gap-3">
            <input
              type="email"
              required
              placeholder="Enter your email"
              className="
                bg-black/50
                border
                border-gray-700
                rounded-lg
                px-4
                py-3
                text-sm
                outline-none
                focus:border-[#23f5cb]
              "
            />

            <button
              className="
                bg-[#20bfa0]
                text-black
                px-5
                py-2
                rounded-full
                text-sm
                font-semibold
                hover:bg-linear-to-r
                hover:from-[#23f5cb]
                hover:to-[#1ab080]
                transition-color
                duration-200
                cursor-pointer
              "
            >
              Subscribe
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-gray-800 mt-20 pt-6 text-center text-sm">
        © 2026 Auto Wisdom. All rights reserved.
      </div>

      <div
        className="
          fixed
          bottom-6
          right-6
          bg-teal-400
          w-12
          h-12
          rounded-full
          flex
          items-center
          justify-center
          cursor-pointer
          shadow-lg
          hover:scale-105
          transition
        "
      >
        <MessageCircle className="text-black" />
      </div>
    </footer>
  );
};

export default Footer;
