import React from 'react';

const steps = [

  {
    number: "01",
    title: "Place Your Order",
    description:
      "Browse our organic range and place your order in a few easy clicks.",
  },
  {
    number: "02",
    title: "Harvest from Farm",
    description:
      "We pick the freshest items straight from local organic farms.",
  },
  {
    number: "03",
    title: "Eco-Packaging",
    description:
      "We use sustainable, hygienic packaging to ensure freshness.",
  },
  {
    number: "04",
    title: "Quick Delivery",
    description:
      "Your order reaches your doorstep within hours, farm-fresh.",
  },
];



const How = () => {
  return (
    <div  className="py-16 px-12 bg-green-50">
 
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">

        {/* Left Image */}
        <div className="flex-1">
          <img
            src=""
            alt="Farm workers"
            className="rounded-lg shadow-lg"
          />
        </div>

        {/* Right Steps */}
        <div className="flex-1">
          <h2 className="text-4xl font-bold mb-8">How It Works</h2>
          <div className="space-y-6">
            {steps.map((step) => (
              <div key={step.number} className="flex items-start gap-4">
                {/* Step Number */}
                <span className="text-green-600 font-bold text-2xl">
                  {step.number}
                </span>

                {/* Step Text */}
                <div>
                  <h3 className="text-xl font-semibold">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
   



    </div>
  )
}

export default How
