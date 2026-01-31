import { useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const useScrollAnimationService = (refs, containerRef) => {
  useEffect(() => {
    if (!refs?.current?.length || !containerRef?.current) return;

    const elements = refs.current;

    gsap.fromTo(
      elements,
      {
        scale: 1,
        y: 40,
      },
      {
        scale: 0.88,
        y: 0,
        ease: "none",
        stagger: 0.25,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 35%",
          scrub: 1,
        },
      },
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);
};

export default useScrollAnimationService;
