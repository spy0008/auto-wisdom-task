import { useState } from "react";
import {
  ChevronUp,
  ChevronDown,
} from "lucide-react";
import { faqs } from "../../constants/faq";

const FAQ = () => {
  const [active, setActive] = useState(null);

  return (
    <section className="pb-20 pt-40 -mt-30 px-6 text-white">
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
        Common Questions
      </h5>

      <h2 className="text-[#6de7b9] text-center mb-3.5 text-5xl font-bold">
        Frequently Asked Questions
      </h2>

      <h2 className="text-white text-center mb-6 text-5xl font-bold">
        Everything You Need to Know
      </h2>

      <p className="text-white text-xl text-center mb-10 max-w-3xl tracking-widest mx-auto">
        Find answers to the most common questions about our consultation
        services.
      </p>

      <div className="max-w-3xl mx-auto space-y-4">
        {faqs.map((item, i) => (
          <div
            key={i}
            className="
              border-b
              border-[#143b34]
              overflow-hidden
            "
          >
            <button
              onClick={() => setActive(active === i ? null : i)}
              className="
                w-full
                flex
                justify-between
                items-center
                px-6
                py-5
                text-left
                font-medium
                text-lg
                hover:underline
                hover:text-teal-400
                transition-all
                duration-200
                cursor-pointer
              "
            >
              {item.q}

              {active === i ? (
                <ChevronUp className="text-teal-400" />
              ) : (
                <ChevronDown className="text-teal-400" />
              )}
            </button>

            <div
              className={`
                px-6
                text-gray-400
                transition-all
                duration-300
                overflow-hidden
                ${active === i ? "max-h-40 pb-5" : "max-h-0"}
              `}
            >
              {item.a}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQ;
