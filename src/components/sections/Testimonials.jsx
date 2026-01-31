import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import useScrollAnimation from "../../hooks/useScrollAnimation";
import { testimonials } from "../../constants/testimonials";

gsap.registerPlugin(ScrollTrigger);

const Testimonials = () => {
  const [index, setIndex] = useState(0);
  const sectionRef = useRef(null);
  const ref = useRef(null);

  useScrollAnimation(ref);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    gsap.fromTo(
      sectionRef.current,
      { opacity: 1, scale: 1 },
      {
        opacity: 0,
        scale: 0.68,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 30%",
          end: "top 0%",
          scrub: true,
        },
      },
    );
  }, []);

  const prevSlide = () => {
    setIndex(index === 0 ? testimonials.length - 1 : index - 1);
  };

  const nextSlide = () => {
    setIndex(index === testimonials.length - 1 ? 0 : index + 1);
  };

  return (
    <section className="pt-28 pb-5 px-6  text-white">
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
          Client Stories
        </h5>

        <h2 className="text-[#6de7b9] text-center mb-3.5 text-5xl font-bold">
          What Our Clients Say
        </h2>

        <h2 className="text-white text-center mb-10 text-5xl font-bold">
          Real Experiences, Real Results
        </h2>

        <p className="text-white text-xl text-center mb-10 max-w-3xl tracking-widest mx-auto">
          Hear from our satisfied clients who have experienced the Auto Wisdom
          difference.
        </p>
        <div
          ref={sectionRef}
          className="relative max-w-6xl mx-auto overflow-hidden"
        >
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{
              transform: `translateX(-${index * 100}%)`,
            }}
          >
            {testimonials.map((item, i) => (
              <div key={i} className="min-w-full px-6">
                <div
                  className="
                bg-black/50
                backdrop-blur-xl
                border
                border-[#143b34]
                rounded-2xl
                 hover:bg-linear-to-r
  hover:from-[#0b2822]/40
  hover:to-[#0a2b1c]/40
  transition-all
  duration-200
                px-10
                py-22
                flex
                flex-col
                md:flex-row
                lg:items-start
                gap-20
              "
                >
                  <div className="flex flex-col items-center">
                    {item?.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="max-w-44 h-44 rounded-xl object-cover"
                      />
                    ) : (
                      <div
                        className="
                      w-44 h-44
                      rounded-xl
                      bg-linear-to-r
                      from-[#0b2822]
                      to-[#0a2b1c]
              shadow-[0_5px_10px_rgba(41,207,141,0.15)]
                      flex
                      items-center
                      justify-center
                      text-4xl
                      font-bold
                      text-[#5de7d2]
                    "
                      >
                        {item.name.charAt(0)}
                      </div>
                    )}
                    <div className="flex mt-3 gap-1">
                      {[...Array(5)].map((_, s) => (
                        <Star
                          key={s}
                          size={18}
                          className={
                            s < item.rating
                              ? "text-[#29cf8d] fill-[#14b7a5]"
                              : "text-gray-600"
                          }
                        />
                      ))}
                    </div>
                  </div>
                  <div className="text-center lg:text-left">
                    <h4 className="text-2xl font-semibold mb-20 text-[#53cab8]">
                      {item.name}
                    </h4>

                    <p className="text-[#989ca1] leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={prevSlide}
            className="
            absolute
            left-1.5
            top-[50%]
            lg:top-50
            -translate-y-1/2
            bg-linear-to-r
  from-[#0b2818]
  to-[#0a2b1c]
            p-2
            rounded-full
            hover:bg-linear-to-r
  hover:from-[#0b2822]/60
  hover:to-[#0a2b1c]/60
            transition
          "
          >
            <ChevronLeft />
          </button>

          <button
            onClick={nextSlide}
            className="
            absolute
             right-1.5
             top-[50%]
             lg:top-50
            -translate-y-1/2
            bg-[#072924]
            p-2
            rounded-full
            hover:bg-[#29cf8d]/30
            transition
          "
          >
            <ChevronRight />
          </button>

          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <span
                key={i}
                onClick={() => setIndex(i)}
                className={`
                w-2 h-2 transition-all rounded-full cursor-pointer
                ${i === index ? "bg-[#29cf8d] w-4" : "bg-gray-600"}
              `}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
