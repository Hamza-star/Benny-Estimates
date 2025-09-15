"use client";

import { useRef } from "react";
import { useInView, motion } from "framer-motion";
import CountUp from "react-countup";
import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";

const AboutUs = () => {
  const counters = [
    { label: "Projects Completed", value: 80 },
    { label: "Happy Clients", value: 70 },
    { label: "Highly Qualified Estimators", value: 25 },
  ];

  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true });

  return (
    <section
      ref={ref}
      className="max-w-8xl mx-auto px-24 py-20 bg-gray-50 lg:py-24 flex flex-col lg:flex-row items-start gap-12 font-serif relative"
    >
      {/* Left content */}
      <div className="flex-1 z-30 relative">
        <h3 className="text-sm font-semibold text-[#0163BE] mb-6">ABOUT US</h3>
        <h2 className="text-3xl lg:text-4xl font-bold mb-6">
          Transform Your Projects <br />
          into <span className="text-[#0163BE]">Profitable Realities</span>
        </h2>
        <h2 className="text-gray-500 font-sans mb-8 leading-relaxed">
          Construct Estimates is your trusted partner in construction estimating
          and material takeoff services to make the bidding process easier for
          contractors and builders. With our comprehensive services, we
          specialize in providing accurate local pricing estimates and taking
          off entire projects. Our goal is to transform contractors’ potential
          projects into profitable realities, allowing them to focus on other
          aspects of their business.
          <h2 className="mt-2">
            With over 10 years of experience in the construction industry,
            Construct Estimates has built a solid reputation for delivering
            accurate material estimates. Residential, commercial, civil, or
            industrial projects—whatever the scope, our construction managers
            and quantity estimators ensure precision and efficiency at every
            stage.
          </h2>
        </h2>
        {/* Counters */}
        {/* Counters in column layout */}

        <motion.div
          className="flex flex-col sm:flex-row items-start sm:items-start gap-20 mb-8"
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.2 },
            },
          }}
        >
          {counters.map((counter, idx) => (
            <motion.div
              key={idx}
              className="flex flex-col items-start gap-1"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              <div className="text-3xl lg:text-4xl font-bold text-[#0163BE]">
                {inView ? (
                  <CountUp
                    end={counter.value}
                    duration={2}
                    suffix={
                      counter.label !== "Highly Qualified Estimators" ? "+" : ""
                    }
                  />
                ) : (
                  0
                )}
              </div>
              <div className="text-gray-500 text-sm mt-4">{counter.label}</div>
            </motion.div>
          ))}
        </motion.div>
        <motion.div whileHover={{ x: 5 }} className="hidden md:block">
          <Button className="bg-white border border-[#0163BE]  w-64 mt-12 hover:bg-[#014f94] text-[#014f94] hover:text-white flex rounded-full items-center font-semibold">
            About Us
            <ArrowRight size={18} />
          </Button>
        </motion.div>
      </div>

      {/* Right images */}
      <div className="flex-1 relative w-full h-[400px] lg:h-[500px]">
        {/* Ellipse behind images */}
        <div className="absolutetop-5 right-9 w-[50px] h-[50px] lg:w-[180px] lg:h-[180px] bg-blue-100 rounded-full -z-10"></div>

        <img
          src="/1.jpg"
          alt="About 1"
          className="absolute top-0 left-0 border-4 border-white h-[350px] lg:h-[450px] w-auto rounded-tl-xl rounded-tr-xl object-cover shadow-lg z-10"
        />
        <img
          src="/2.jpg"
          alt="About 2"
          className="absolute top-44 left-1/3 ml-3 border-4 border-white h-[300px] lg:h-[330px] w-auto rounded-tr-4xl rounded-br-2xl object-cover shadow-lg z-20"
        />
      </div>
    </section>
  );
};

export default AboutUs;
