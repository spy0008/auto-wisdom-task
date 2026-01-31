import { User, Clock, CheckCircle } from "lucide-react";
import useBookingStore from "../../store/useBookingStore";

const Steps = () => {
  const { step } = useBookingStore();

  const steps = [
    { id: 1, label: "Basic Info", icon: User },
    { id: 2, label: "Date & Time", icon: Clock },
    { id: 3, label: "Confirm", icon: CheckCircle },
  ];

  return (
    <div className="flex justify-between mb-8 bg-black/50 p-4 rounded-xl border border-[#0f3b33]">
      {steps.map((s) => {
        const Icon = s.icon;

        return (
          <div key={s.id} className="flex flex-col items-center gap-2 flex-1">
            <div
              className={`
                w-12 h-12 rounded-full flex items-center justify-center
                border
                ${
                  step >= s.id
                    ? "bg-[#29cf8d] text-black border-[#29cf8d]"
                    : "border-gray-600 text-gray-400"
                }
              `}
            >
              <Icon size={18} />
            </div>

            <p
              className={`text-xs ${
                step >= s.id ? "text-[#29cf8d]" : "text-gray-500"
              }`}
            >
              {s.label}
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default Steps;
