function Offers() {
  const offers = [
    {
      id: 1,
      title: "20% OFF",
      description: "Weekend Special on Chicken Biryani",
    },
    {
      id: 2,
      title: "Buy 2 Get 1",
      description: "Chicken Roll Offer",
    },
    {
      id: 3,
      title: "Family Combo",
      description: "4 Biryani + 4 Cold Drinks @ ₹699",
    },
  ];

  return (
    <section id="offers" className="py-16 bg-yellow-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-red-600 mb-10">
          🎉 Today's Offers
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {offers.map((offer) => (
            <div
              key={offer.id}
              className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-2xl transition"
            >
              <h3 className="text-3xl font-bold text-red-600">
                {offer.title}
              </h3>

              <p className="mt-4 text-gray-700">
                {offer.description}
              </p>

              <button className="mt-6 bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition">
                Claim Offer
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Offers;