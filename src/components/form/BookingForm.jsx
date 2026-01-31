import useBookingStore from "../../store/useBookingStore";

import Steps from "./Steps";
import BasicInfo from "./BasicInfo";
import DateTime from "./DateTime";
import Confirm from "./Confirm";

const BookingForm = ({ closeModal }) => {
  const {
    step,
    setStep,
    selectedPackage,
  } = useBookingStore();

  return (
    <div className="text-white space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">
          Schedule Your Consultation
        </h2>

        <p className="text-gray-400 text-sm">
          {selectedPackage?.name}
        </p>
      </div>

      <Steps />

      {step === 1 && <BasicInfo />}
      {step === 2 && <DateTime />}
      {step === 3 && <Confirm close={closeModal} />}

      {step < 3 && (
        <button
          onClick={() => setStep(step + 1)}
          className="
            w-full
            bg-linear-to-r
            from-[#0c9589]
            to-[#29cf8d]
            py-3
            rounded-full
            font-medium
          "
        >
          Next
        </button>
      )}

    </div>
  );
};

export default BookingForm;
