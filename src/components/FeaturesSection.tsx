// app/components/Services.tsx
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Building2,
  Factory,
  Home,
  Calculator,
  FileSpreadsheet,
  Search,
} from "lucide-react";

const services = [
  {
    title: "Cost Estimating Services",
    description:
      "Construct Estimates offers a wide range of construction cost estimating services and cost management solutions tailored to meet the unique needs of the ever-growing construction industry.",
    icon: <Calculator className="w-8 h-8" />,
  },
  {
    title: "Material Takeoff Services",
    description:
      "Our professional estimators excel in producing accurate takeoffs that form a solid foundation for your bidding process. By meticulously analyzing construction drawings, sketches, and project specifications...",
    icon: <FileSpreadsheet className="w-8 h-8" />,
  },
  {
    title: "Residential Estimating Services",
    description:
      "At Construct Estimates, we take pride in our track record of successful projects with satisfied clients. We have provided comprehensive estimates for diverse residential endeavors...",
    icon: <Home className="w-8 h-8" />,
  },
  {
    title: "Commercial Estimating Services",
    description:
      "Construct Estimates, your trusted partner for accurate and efficient commercial estimating services. Our precise and detailed approach empowers Contractors, Subcontractors...",
    icon: <Building2 className="w-8 h-8" />,
  },
  {
    title: "Industrial Estimating Services",
    description:
      "Are you in need of professional industrial estimating services that can save you money and improve the accuracy of your estimates? We offer comprehensive quantity takeoffs, cost estimates, and analysis services to...",
    icon: <Factory className="w-8 h-8" />,
  },
  {
    title: "Preliminary Estimates Services",
    description:
      "Are you tired of grappling with incomplete drawing plans and struggling to prepare accurate estimates? This uncertainty makes it challenging to prepare accurate estimates and can hinder your progress...",
    icon: <Search className="w-8 h-8" />,
  },
];

export default function Services() {
  return (
    <section className="py-16 px-6 md:px-12 lg:px-24 bg-white">
      <h2 className="text-3xl font-serif md:text-4xl font-bold text-center mb-4">
        Our Construction Estimating{" "}
        <span className="text-[#0163BE]">Services</span>
      </h2>
      <p className="text-center text-gray-600 font-serif max-w-2xl mx-auto mb-12">
        Whether you're a general Contractor, Subcontractor, Lender, Builder,
        Architect, Engineering Firm, or Vendor, we cater to all your estimating
        needs.
      </p>

      {/* Services Grid */}
      <div className="grid gap-6 md:grid-cols-2 font-serif lg:grid-cols-4">
        {services.map((service, idx) => (
          <Card
            key={idx}
            className="group p-6 rounded-2xl border border-gray-200 bg-white 
                       hover:bg-[#0163BE] hover:text-white transition-all duration-300 shadow"
          >
            <CardContent className="flex flex-col gap-4">
              <div
                className="w-12 h-12 flex items-center justify-center rounded-lg 
                           bg-blue-100 group-hover:bg-white/20 transition"
              >
                <div className="text-[#0163BE] group-hover:text-white">
                  {service.icon}
                </div>
              </div>
              <h3 className="text-lg font-semibold">{service.title}</h3>
              <p className="text-sm leading-relaxed text-gray-600 group-hover:text-white/90">
                {service.description}
              </p>
            </CardContent>
          </Card>
        ))}

        {/* Extra Cards */}
        <Card
          className="group p-6 rounded-2xl border border-gray-200 bg-white 
                         hover:bg-[#0163BE] hover:text-white transition-all duration-300 shadow"
        >
          <CardContent className="flex flex-col gap-4">
            <h3 className="text-lg font-semibold text-[#0163BE] group-hover:text-white">
              Get our Monthly Subscription
            </h3>
            <p className="text-sm text-gray-600 group-hover:text-white/90">
              Get the hassle free estimates every month
            </p>
            <Button
              variant="outline"
              className="mt-2 border-[#0163BE] text-[#0163BE] group-hover:bg-white group-hover:text-[#0163BE]"
            >
              Contact Us →
            </Button>
          </CardContent>
        </Card>

        <Card
          className="group p-6 rounded-2xl border border-gray-200 bg-white 
                         hover:bg-[#0163BE] hover:text-white transition-all duration-300 shadow"
        >
          <CardContent className="flex flex-col gap-4">
            <h3 className="text-lg font-semibold text-[#0163BE] group-hover:text-white">
              Want An Accurate Estimate?
            </h3>
            <p className="text-sm text-gray-600 group-hover:text-white/90">
              Transform your commercial visions into tangible realities with us.
            </p>
            <Button
              variant="outline"
              className="mt-2 border-[#0163BE] text-[#0163BE] group-hover:bg-white group-hover:text-[#0163BE]"
            >
              Contact Us →
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
