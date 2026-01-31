import Badge from "../common/Badge";
import { UserRound, Clock, CheckCircle } from "lucide-react";

const Hero = () => {
  return (
    <section
      className="
        relative
        min-h-[60vh]
        flex flex-col
        items-center
        justify-center
        text-center
        text-white
        px-6
        mb-10
      "
    >
      <div className="space-y-8 items-center flex flex-col max-w-5xl">
        <Badge />

        <h1 className="text-6xl md:text-7xl font-bold tracking-tight">
          <span className="block text-[#21c0a2]">Car Consultancy Services</span>

          <span className="block">Your Trusted Car Concierge</span>
        </h1>

        <p className="text-xl text-gray-300 max-w-xl lg:max-w-2xl mx-auto">
          Choose the consultation package that suits your needs best. Get expert
          advice tailored just for you.
        </p>
      </div>

      <div className="absolute -bottom-18 lg:-bottom-22 w-[80%] lg:w-[50%] h-2 bg-[#05110e] rounded-full">
        <div className="h-2 w-6 bg-[#21c0a2] rounded-l-full"></div>
      </div>

      <div className="absolute -bottom-30 lg:-bottom-34.5 w-full flex justify-center gap-24 lg:gap-42">
        <div className="flex flex-col items-center">
          <div className="bg-linear-to-r from-[#0c9589] to-[#29cf8d] p-3 rounded-full shadow-lg">
            <UserRound />
          </div>

          <span className="mt-2 text-sm">Choose Package</span>
        </div>

        <div className="flex flex-col items-center text-gray-500">
          <div className="border border-[#157c69] p-3 rounded-full">
            <Clock />
          </div>

          <span className="mt-2 text-sm">Enter Details</span>
        </div>

        <div className="flex flex-col items-center text-gray-500">
          <div className="border border-[#157c69] p-3 rounded-full">
            <CheckCircle />
          </div>

          <span className="mt-2 text-sm">Consultation Scheduled</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
