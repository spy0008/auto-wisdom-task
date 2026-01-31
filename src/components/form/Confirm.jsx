import useBookingStore from "../../store/useBookingStore";

const Confirm = ({ close }) => {
  const { user, schedule, selectedPackage, resetForm, saveBooking } =
    useBookingStore();

  const handleSubmit = () => {
    saveBooking();
    resetForm();
    close();
  };

  return (
    <div className="space-y-4 text-sm text-gray-300">
      <p>
        <b>Name:</b> {user.name}
      </p>

      <p>
        <b>Email:</b> {user.email}
      </p>

      <p>
        <b>Phone:</b> {user.phone}
      </p>

      <p>
        <b>Date:</b> {schedule.date}
      </p>

      <p>
        <b>Time:</b> {schedule.time}
      </p>

      <p>
        <b>Package:</b> {selectedPackage?.name}
      </p>

      <button
        onClick={handleSubmit}
        className="
          w-full mt-4
          bg-[#29cf8d]
          text-black
          cursor-pointer
          py-3
          rounded-full
          font-medium
        "
      >
        Confirm Booking
      </button>
    </div>
  );
};

export default Confirm;
