function ChefSpecial() {
  return (
    <section className="bg-red-50 py-16">

      <h2 className="text-4xl text-center font-bold text-red-600">
        👨‍🍳 Chef Special
      </h2>

      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8 mt-10 px-6">

        <div className="bg-white rounded-xl shadow-lg p-6 text-center">
          <h3 className="text-2xl font-bold">Chicken Biryani</h3>
          <p className="mt-3 text-gray-600">
            Our Most Loved Dish ❤️
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 text-center">
          <h3 className="text-2xl font-bold">Chicken Roll</h3>
          <p className="mt-3 text-gray-600">
            Crispy & Delicious
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 text-center">
          <h3 className="text-2xl font-bold">Family Combo</h3>
          <p className="mt-3 text-gray-600">
            Best Value Meal
          </p>
        </div>

      </div>

    </section>
  );
}

export default ChefSpecial;