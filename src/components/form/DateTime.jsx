import useBookingStore from "../../store/useBookingStore";

const DateTime = () => {
  const { schedule, setSchedule } = useBookingStore();

  return (
    <div className="space-y-4">

      <input
        type="date"
        className="input"
        value={schedule.date}
        onChange={(e) => setSchedule({ date: e.target.value })}
      />

      <input
        type="time"
        className="input"
        value={schedule.time}
        onChange={(e) => setSchedule({ time: e.target.value })}
      />

    </div>
  );
};

export default DateTime;