import useBookingStore from "../../store/useBookingStore";

const BasicInfo = () => {
  const { user, setUser } = useBookingStore();

  return (
    <div className="space-y-4">

      <input
        className="input"
        placeholder="Full Name"
        value={user.name}
        onChange={(e) => setUser({ name: e.target.value })}
      />

      <input
        className="input"
        placeholder="Email"
        value={user.email}
        onChange={(e) => setUser({ email: e.target.value })}
      />

      <input
        className="input"
        placeholder="Phone"
        value={user.phone}
        onChange={(e) => setUser({ phone: e.target.value })}
      />

    </div>
  );
};

export default BasicInfo;
