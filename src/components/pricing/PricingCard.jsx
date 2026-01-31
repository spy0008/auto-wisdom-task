import { useState } from "react";
import { CheckCircle } from "lucide-react";
import useBookingStore from "../../store/useBookingStore";
import Dialog from "../common/Dialog";

const PricingCard = ({ pkg, openModal }) => {
  const { setPackage } = useBookingStore();

  const [showInfo, setShowInfo] = useState(false);

  const hasDiscount = pkg.discount && pkg.discount > 0;

  return (
    <>
      <div
        className="relative  backdrop-blur-2xl hover:shadow-[0_8px_10px_0_rgba(5,34,32,1)] shadow-[0_2px_5px_0_rgba(5,34,30,1)] border border-[#042622] rounded-4xl p-6  text-white transition-all duration-200 hover:scale-[1.03]

        "
      >
        {hasDiscount && (
          <div className="absolute top-0 rounded-bl-lg  right-0  bg-pink-500 rounded-tr-4xl w-25 text-center py-1 text-xs font-semibold">
            Limited Offer
          </div>
        )}
        {pkg.best && (
          <span className="absolute   bg-linear-to-r  from-[#0c9589]   to-[#29cf8d] rounded-br-xl rounded-tl-4xl top-0 left-0 px-3 py-1 text-xs  border border-[#042622]">
            Best Value
          </span>
        )}

        <div className="flex flex-col backdrop-blur-2xl items-center py-10 gap-5">
          <h2 className="text-2xl text-[#51c5b1] max-w-50 text-center font-semibold mb-1">
            {pkg.name}
            {pkg.subtitle && (
              <p className="text-xl text-[#51c5b1] mb-1">{pkg.subtitle}</p>
            )}
          </h2>

          <p className="text-gray-400 text-sm mb-4">{pkg.duration}</p>

          <div className="flex items-end gap-2 mb-1">
            <span className="text-3xl font-bold text-[#0f8479]">
              ₹{pkg.price}
            </span>

            <span className="text-gray-500 line-through text-sm">
              ₹{pkg.original}
            </span>
          </div>

          {hasDiscount && (
            <p className="text-xs text-red-400 mb-4">Save {pkg.discount}%</p>
          )}

          <ul className="space-y-2 mb-6 text-sm">
            {pkg.features.map((item, i) => (
              <li key={i} className="flex items-center gap-2 text-gray-300">
                <CheckCircle size={16} className="text-[#0f8479]" />
                {item}
              </li>
            ))}
          </ul>

          <div className="space-y-3">
            <button
              onClick={() => {
                setPackage(pkg);
                openModal();
              }}
              className="
              w-full
              bg-linear-to-r
              from-[#0c9589]
              to-[#29cf8d]
              py-2.5
              rounded-full
              font-medium
              hover:opacity-90
              cursor-pointer
            "
            >
              Pay ₹{pkg.price}
            </button>

            <button
              onClick={() => setShowInfo(true)}
              className="
              w-full
              text-sm
              border
              py-2
              rounded-full
              border-[#042622]
              cursor-pointer
              text-[#29c5b1]
              bg-[#092c21]
              hover:text-white
              transition
            "
            >
              Learn more →
            </button>
          </div>
        </div>
      </div>

      <Dialog open={showInfo} onClose={() => setShowInfo(false)}>
        <div className="space-y-6 text-white">
          <div>
            <h3 className="text-3xl font-semibold text-[#29cf8d] mb-2">
              {pkg.name}
            </h3>
            <div className="w-16 h-1 bg-[#29cf8d] rounded-full" />
          </div>

          <p className="text-gray-400 leading-relaxed text-sm">
            {pkg.learnMore}
          </p>

          {pkg.discount && (
            <div
              className="
        rounded-xl
        p-5
        bg-linear-to-r
        from-red-900/40
        via-red-800/30
        to-red-900/40
        border
        border-red-900/50
      "
            >
              <h4 className="text-red-400 font-semibold mb-1">
                Special Offer!
              </h4>

              <p className="text-sm">
                <span className="line-through text-gray-500 mr-2">{`₹${pkg.original}`}</span>

                <span className="text-red-400 font-semibold">
                  Now only {`₹${pkg.price}`}
                </span>

                <span className="text-gray-400 ml-1">{`(${pkg.discount}% off)`}</span>
              </p>
            </div>
          )}

          <div className="flex justify-end pt-4">
            <button
              onClick={() => setShowInfo(false)}
              className="
          bg-[#29cf8d]
          text-black
          px-6
          py-2
          rounded-full
          cursor-pointer
          font-medium
          hover:bg-[#1fb79a]
          transition
        "
            >
              Close
            </button>
          </div>
        </div>
      </Dialog>
    </>
  );
};

export default PricingCard;
