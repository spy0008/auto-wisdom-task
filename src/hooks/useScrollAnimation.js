import { useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const useScrollAnimation = (containerRef) => {
  useEffect(() => {
    if (!containerRef.current) return;

    const el = containerRef.current;

    gsap.fromTo(
      el,
      {
        scale: 1,
      },
      {
        scale: 0.75,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top 75%",
          end: "top 25%",
          scrub: true,
        },
      },
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);
};

export default useScrollAnimation;
