function Footer() {
  return (
    <footer className="bg-red-600 text-white py-10">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">

        {/* Restaurant Info */}
        <div>
          <h2 className="text-3xl font-bold mb-4">
            🍗 PFC Family Restaurant
          </h2>

          <p className="text-red-100">
            Fresh Food • Fast Service • Best Taste
          </p>

          <p className="mt-4 text-red-100">
            📍 Pachrukhi, Siwan, Bihar
          </p>

          <p className="text-red-100">
            📞 +91 7033331118
          </p>

          <p className="text-red-100">
            📧 pfcrestaurant@gmail.com
          </p>
        </div>

        {/* Opening Hours */}
        <div>
          <h2 className="text-2xl font-bold mb-4">
            Opening Hours
          </h2>

          <p>Monday - Sunday</p>
          <p>10:00 AM - 10:00 PM</p>

          <button className="mt-5 bg-white text-red-600 px-5 py-2 rounded-lg font-semibold hover:bg-gray-100">
            Order Now
          </button>
        </div>

        {/* Social Links */}
        <div>
          <h2 className="text-2xl font-bold mb-4">
            Follow Us
          </h2>

          <div className="space-y-3">

            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="block hover:underline"
            >
              📘 Facebook
            </a>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="block hover:underline"
            >
              📸 Instagram
            </a>

            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              className="block hover:underline"
            >
              ▶️ YouTube
            </a>

            <a
              href="https://wa.me/917033331118"
              target="_blank"
              rel="noreferrer"
              className="block hover:underline"
            >
              💬 WhatsApp
            </a>

          </div>
        </div>

      </div>

      <hr className="border-red-400 my-8" />

      <p className="text-center text-red-100">
        © {new Date().getFullYear()} PFC Family Restaurant. All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;