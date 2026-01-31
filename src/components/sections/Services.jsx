import { useRef } from "react";

import useScrollAnimationService from "../../hooks/useScrollAnimationService.js";
import { services } from "../../constants/services.js";

const Services = () => {
  const containerRef = useRef(null);
  const animRefs = useRef([]);

  animRefs.current = [];

  const addRef = (el) => {
    if (el && !animRefs.current.includes(el)) {
      animRefs.current.push(el);
    }
  };

  useScrollAnimationService(animRefs, containerRef);

  return (
    <section
      ref={containerRef}
      className="py-20 px-7 text-white bg-black/20 backdrop-blur-2xl"
    >
      <h6 className="text-sm  uppercase border text-[#6cb7a9] w-fit mx-auto px-3 tracking-widest py rounded-full bg-[#071e1d] font-bold mb-6">
        Our Services
      </h6>

      <h2
        ref={addRef}
        className="text-white text-center text-4xl lg:text-5xl tracking-tight font-semibold mb-4"
      >
        The Auto Wisdom Advantage
      </h2>

      <p
        ref={addRef}
        className="text-[#bcc0c7] text-center mb-16 max-w-3xl tracking-widest mx-auto"
      >
        High-touch, data-backed guidance to help you buy, maintain, and upgrade
        your vehicle with confidence.
      </p>

      <div className="grid  grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {services.map((item, i) => (
          <div
            key={i}
            ref={addRef}
            className="
              bg-black/60
              backdrop-blur-xl
              border
              border-[#191c1d]
              rounded-xl
              flex
              flex-col
              items-start
              gap-2
              p-6

              hover:shadow-[0_20px_30px_rgba(41,207,141,0.15)]

              transition-all
              duration-200
            "
          >
            <item.icon
              size={40}
              className="text-[#94f1de] rounded-xl bg-[#072924] border border-[#0b3d36] p-2 mb-1"
            />

            <h3 className="text-xl font-semibold mb-2">{item.title}</h3>

            <p className="text-gray-400 text-sm">{item.desc}</p>

            <span className="font-semibold rounded-full text-[10px] text-[#7fada6] px-2 py-1 bg-[#020c0d] border border-[#051b19]">
              {item.tag}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
