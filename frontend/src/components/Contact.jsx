function Contact() {
  return (
  
  <section id="contact" className="bg-gray-100 py-16">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-red-600 mb-10">
          📍 Contact Us
        </h2>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Contact Details */}
          <div className="bg-white rounded-xl shadow-lg p-8">

            <h3 className="text-3xl font-bold text-red-600 mb-6">
              🍗 PFC Family Restaurant
            </h3>

            <p className="text-lg mb-4">
              📍 Pachrukhi, Siwan, Bihar
            </p>

            <p className="text-lg mb-4">
              📞 +91 7033331118
            </p>

            <p className="text-lg mb-4">
              📧 pfcrestaurant@gmail.com
            </p>

            <p className="text-lg mb-4">
              🕒 Open: 10:00 AM – 10:00 PM
            </p>

            <button className="mt-6 bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition">
              📞 Call Now
            </button>

          </div>

          {/* Google Map */}
          <div className="rounded-xl overflow-hidden shadow-lg">

            <iframe
              title="Restaurant Location"
              src="https://www.google.com/maps?q=Pachrukhi,Siwan,Bihar&output=embed"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;