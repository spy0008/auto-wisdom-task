import { useRef } from "react";
import useScrollAnimation from "../../hooks/useScrollAnimation";
import { Award } from "lucide-react";
import { stats } from "../../constants/impact";

const Impact = () => {
  const ref = useRef(null);

  useScrollAnimation(ref);

  return (
    <section className="py-32 px-30 lg:px-12 text-white ">
      <div ref={ref}>
        <h5
          className="text-sm mb-9 font-medium mx-auto  bg-linear-to-r
        from-[#0c9589]
        to-[#29cfb4]
        w-fit
        flex items-center gap-2
        px-6 py-2
        rounded-full
        shadow-lg
        shadow-[#145d52]"
        >
          <Award size={15} className="text-[#50dcc6]" />
          Our Impact
        </h5>

        <h2 className="text-[#6de7b9] text-center mb-10 text-5xl font-bold">
          100+ Happy Customers
        </h2>

        <p className="text-white text-xl text-center mb-10 max-w-3xl tracking-widest mx-auto">
          We've proudly served over 100 customers with personalized automotive
          insights and expert guidance.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto w-full px-4">
          {stats.map((item, i) => (
            <div
              key={i}
              className="
              bg-black/20
              backdrop-blur-xl
              border
              border-[#191c1d]
              rounded-xl
              flex
              flex-col
              items-center
              gap-2
              px-
              py-4
              hover:bg-linear-to-r
  hover:from-[#0b2822]/40
  hover:to-[#0a2b1c]/40
              hover:shadow-[0_20px_30px_rgba(41,207,141,0.15)]
              transition-all
              duration-200
            "
            >
              <item.icon
                size={40}
                className="text-[#c4f7ec] rounded-full bg-linear-to-r from-[#0c9589] to-[#29cf8d] border border-[#0b3d36] p-2 mb-1"
              />

              <h3 className="text-4xl text-[#6de7b9] font-semibold mb-2">
                {item.value}
              </h3>

              <p className="text-[#b6babc] text-sm">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Impact;
