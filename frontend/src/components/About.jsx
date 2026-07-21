function About() {
  return (
  <section id="about" className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-red-600 mb-12">
          About PFC Family Restaurant
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Restaurant Image */}
          <div>
            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900"
              alt="Restaurant"
              className="rounded-2xl shadow-lg w-full h-[400px] object-cover"
            />
          </div>

          {/* About Content */}
          <div>
            <h3 className="text-3xl font-bold mb-5">
              Welcome to PFC Family Restaurant
            </h3>

            <p className="text-lg text-gray-700 leading-8 mb-6">
              PFC Family Restaurant Pachrukhi serves delicious, hygienic and
              freshly prepared food. Whether you love Biryani, Burgers,
              Pizza, Rolls or Cold Drinks, we promise great taste, quality
              ingredients and quick service.
            </p>

            <div className="grid grid-cols-2 gap-4">

              <div className="bg-red-50 p-5 rounded-xl shadow">
                <h4 className="font-bold text-red-600">
                  🍔 Fresh Food
                </h4>
                <p className="text-gray-600 mt-2">
                  Fresh ingredients every day.
                </p>
              </div>

              <div className="bg-red-50 p-5 rounded-xl shadow">
                <h4 className="font-bold text-red-600">
                  🚀 Fast Service
                </h4>
                <p className="text-gray-600 mt-2">
                  Quick preparation and delivery.
                </p>
              </div>

              <div className="bg-red-50 p-5 rounded-xl shadow">
                <h4 className="font-bold text-red-600">
                  ❤️ Quality
                </h4>
                <p className="text-gray-600 mt-2">
                  Best quality and hygiene.
                </p>
              </div>

              <div className="bg-red-50 p-5 rounded-xl shadow">
                <h4 className="font-bold text-red-600">
                  😊 Customer First
                </h4>
                <p className="text-gray-600 mt-2">
                  Your satisfaction is our priority.
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default About;