import { CheckCircle, Handshake, Leaf, Truck } from 'lucide-react';
import React from 'react'
const features = [
  {
    id: 1,
    icon: <Leaf size={40} />,
    title: "100% Organic",
    desc: "All our produce is grown without harmful chemicals or pesticides.",
  },
  {
    id: 2,
    icon: <Truck size={40} />,
    title: "Fast Delivery",
    desc: "We deliver fresh produce at your doorstep within hours of harvesting.",
  },
  {
    id: 3,
    icon: <Handshake size={40} />,
    title: "Farmer Support",
    desc: "Empowering local farmers with fair trade and sustainable practices.",
  },
  {
    id: 4,
    icon: <CheckCircle size={40} />,
    title: "Quality Assured",
    desc: "Every item is checked for freshness and quality before delivery.",
  },
];


const WhysChoose = () => {
  return (
         <section className="bg-gray-100 py-20 px-6">
      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-700 mb-14">
        Why Choose Us
      </h2>

       <div className="max-w-7xl mx-auto grid md:grid-cols-4 sm:grid-cols-2 gap-10">
        {features.map((item) => (
          <div
            key={item.id}
            className="bg-gray-300 rounded-2xl shadow-md p-10 text-center hover:shadow-xl transition duration-300"
          >
            {/* Icon */}
            <div className="flex justify-center text-green-600 mb-6">
              {item.icon}
            </div>

            {/* Title */}
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              {item.title}
            </h3>

            {/* Description */}
            <p className="text-gray-600 text-sm leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
      </section>
  )
}

export default WhysChoose