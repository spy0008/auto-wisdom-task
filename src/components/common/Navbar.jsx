import { UserRound } from "lucide-react";

const Navbar = () => {
  return (
    <nav
      className="
        fixed top-0 left-0
        w-full h-16
        flex items-center justify-between
        px-16
        bg-[#0a0b0c]/80
        backdrop-blur-xl
        border-b border-[#26272b]
        z-50
      "
    >
      
      <div className="flex items-center gap-2">

        <img
          src="/logo.png"
          alt="Auto Wisdom"
          className="w-12 h-8 object-contain"
        />

        <h1
          className="
            text-xl font-medium
            bg-linear-to-r
            from-[#0b9e72]
            via-[#29cfb4]
            to-[#0ea67f]
            bg-clip-text
            text-transparent
          "
        >
          Auto Wisdom
        </h1>

      </div>

      <div className="hidden lg:flex gap-6 text-sm text-white">

        {[
          "Home",
          "Consult Us",
          "News & Blogs",
          "Products",
          "Detailing",
          "About",
        ].map((item) => (
          <span
            key={item}
            className="
              cursor-pointer
              transition-colors
              duration-200
              hover:text-[#2ad0b8]
            "
          >
            {item}
          </span>
        ))}

      </div>

      <div
        className="
          text-white
          border border-[#1a1b1d]
          bg-black
          rounded-full
          p-2
          cursor-pointer
        "
      >
        <UserRound size={20} />
      </div>

    </nav>
  );
};

export default Navbar;
