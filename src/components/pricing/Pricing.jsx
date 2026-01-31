import { useState } from "react";

import { PACKAGES } from "../../constants/packages";

import PricingCard from "./PricingCard";
import Dialog from "../common/Dialog";
import BookingForm from "../form/BookingForm";

const Pricing = () => {
  const [open, setOpen] = useState(false);

  return (
    <section className="py-42 lg:px-12 px-30 text-white">

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {PACKAGES.map((pkg) => (
          <PricingCard key={pkg.id} pkg={pkg} openModal={() => setOpen(true)} />
        ))}
      </div>

      <Dialog open={open} onClose={() => setOpen(false)}>
        <BookingForm closeModal={() => setOpen(false)} />
      </Dialog>
    </section>
  );
};

export default Pricing;
