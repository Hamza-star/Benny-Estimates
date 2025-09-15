"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";

const steps = [
  {
    title: "Submit Your Drawing Plans",
    description:
      "You can easily upload your drawing plans in various formats including PDF files through our user-friendly platform, contact page or simply email us at info@constructestimates.com. We value your convenience, so feel free to choose the method that works best for you. Don’t forget to provide us with essential information about your project scope and any specific details by filling out the form.",
  },
  {
    title: "We Review The Plans",
    description:
      "Our team will swiftly proceed to review the intricacies of your project. We understand that every client and project is unique, which is why we take the time to analyze factors such as project range, complexity, and involved trades. This ensures complete transparency and allows you to make informed decisions.",
  },
  {
    title: "Get A Quote",
    description:
      "After reviewing your plans, we will promptly respond to you with a detailed quote containing essential information such as the invoice, turnaround time, and delivery date. If you find the quote acceptable, you can proceed to make the payment using your preferred method, whether it’s a credit card, debit card, or PayPal.",
  },
  {
    title: "Receive an Estimate",
    description:
      "Our estimators will meticulously perform takeoffs and generate an accurate estimate for your construction project. We ensure that the estimate is presented clearly and organized, allowing you to understand and evaluate the costs involved easily. You will receive the estimate in an Excel format using our template or customized to fit your specific requirements.",
  },
];

export default function PlansTimeline() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="max-w-7xl mx-auto px-6 py-20 lg:py-24 flex flex-col lg:flex-row items-start gap-12 font-serif relative">
      {/* LEFT IMAGES LIKE AboutUs */}
      <div className="flex-1 relative w-full h-[400px] lg:h-[500px]">
        {/* Ellipse */}
        <div className="absolute top-5 right-9 w-[80px] h-[80px] lg:w-[180px] lg:h-[180px] bg-blue-100 rounded-full -z-10"></div>

        <img
          src="/1.jpg"
          alt="Plans 1"
          className="absolute top-0 left-0 h-[350px] lg:h-[450px] w-auto rounded-tl-xl rounded-tr-xl object-cover shadow-lg z-10"
        />
        <img
          src="/2.jpg"
          alt="Plans 2"
          className="absolute top-44 left-1/3 ml-3 h-[300px] lg:h-[330px] w-auto rounded-tr-4xl rounded-br-2xl object-cover shadow-lg z-20"
        />
      </div>

      {/* RIGHT TIMELINE */}
      <div className="flex-1 relative">
        {/* Vertical dashed line */}
        <div className="absolute left-6 top-0 bottom-0 border-l-2 border-dashed border-gray-300" />

        <div className="flex flex-col gap-10">
          {steps.map((step, index) => (
            <div key={index} className="relative pl-20">
              {/* Circle numbers */}
              <button
                onClick={() => setActiveStep(index)}
                className={`absolute left-0 w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-colors ${
                  activeStep === index
                    ? "bg-[#0163BE] text-white"
                    : "bg-white border border-gray-400 text-gray-700"
                }`}
              >
                {index + 1}
              </button>

              {/* Step title */}
              <h3
                className={`cursor-pointer font-semibold text-xl ${
                  activeStep === index ? "text-[#0163BE]" : "text-gray-800"
                }`}
                onClick={() => setActiveStep(index)}
              >
                {step.title}
              </h3>

              {/* Description + Button */}
              <AnimatePresence>
                {activeStep === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.4 }}
                    className="mt-2"
                  >
                    <p className="text-gray-500 leading-relaxed mb-4">
                      {step.description}
                    </p>

                    <button className="flex items-center gap-2 border border-[#0163BE] text-[#0163BE] px-5 py-2 rounded-full font-semibold transition-all duration-300 hover:bg-[#0163BE] hover:text-white">
                      Upload Your Plans
                      <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#0163BE] text-white group-hover:bg-white group-hover:text-[#0163BE] transition-colors">
                        <ArrowRight size={16} />
                      </span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
