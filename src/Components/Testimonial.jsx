
import React from "react";
import Opinion from "./Opinion";

const Testimonial = () => {
  return (
    <>
      <div className="container w-11/12 my-20 mx-auto">
        <h1 className="text-center text-white my-12 text-xl font-semibold">
          What People are saying
        </h1>
        <div className="md:grid md:grid-rows-2 md:grid-cols-2 lg:grid lg:grid-rows-2 lg:grid-cols-3 gap-4">
          <Opinion
            user="https://randomuser.me/api/portraits/men/32.jpg"
            name="John Doe"
            company="Stellar Solution"
          />
          <Opinion
            user="https://randomuser.me/api/portraits/women/45.jpg"
            name="Jane Smith"
            company="Quantum Innovation"
          />
          <Opinion
            user="https://randomuser.me/api/portraits/men/12.jpg"
            name="David Johnson"
            company="Visionary Creation"
          />
          <Opinion
            user="https://randomuser.me/api/portraits/women/50.jpg"
            name="Emmy Davis"
            company="Synergy Systems"
          />
          <Opinion
            user="https://randomuser.me/api/portraits/men/26.jpg"
            name="Donald Smith"
            company="Fusion Dynamics"
          />
          <Opinion
            user="https://randomuser.me/api/portraits/men/60.jpg"
            name="Jonny David"
            company="Microsoft"
          />
        </div>
      </div>
    </>
  );
};

export default Testimonial;
