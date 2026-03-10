import React from 'react'


const AboutUs= () => {
  return (
    <section className="w-full bg-gray-100 py-20 px-6 md:px-16">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* LEFT CONTENT */}
        <div>
          <h2 className="text-4xl font-bold text-black mb-4">
            About Us
          </h2>

          <h3 className="text-green-600 text-xl font-semibold mb-6">
            Fresh . Local . Organic
          </h3>

          <p className="text-gray-600 text-lg leading-relaxed mb-6">
            at NatureHarvest, we believe in produce directly from our partnered
            farmers. our mission is to promote healthy living, sustainable
            farming, and fair trade for local communities.
          </p>

          <p className="text-gray-600 text-lg leading-relaxed mb-8">
            we carefully select farms that follow natural practices – no
            chemicals, no shortcuts. just pure, wholesome food delivered
            straight to your doorstep.
          </p>

          <button className="bg-green-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-green-700 transition duration-300">
            Learn more
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center md:justify-end">
          <img
            src={abc}
            alt="Organic food"
            className="rounded-xl shadow-lg w-full max-w-md object-cover"
          />
        </div>

      </div>
    </section>
  )
}

export default AboutUs;