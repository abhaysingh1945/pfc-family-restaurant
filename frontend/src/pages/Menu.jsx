import { useEffect, useState } from "react";
import axios from "axios";
import { useCart } from "../context/CartContext";


function Menu() {
  const [menu, setMenu] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const { addToCart } = useCart();

  useEffect(() => {
    getMenu();
  }, []);

  const getMenu = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/menu");
      setMenu(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const filteredMenu = menu.filter((item) => {
    const matchSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "All" || item.category === category;

    return matchSearch && matchCategory;
  });

  return (
   
   <div id="menu" className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-4xl font-bold text-center text-red-600 mb-10">
        🍔 Our Menu
      </h1>

      {/* Search + Category */}
      <div className="flex flex-col md:flex-row gap-4 justify-center mb-10">
        <input
          type="text"
          placeholder="Search food..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-lg px-4 py-2 md:w-80"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border rounded-lg px-4 py-2"
        >
          <option>All</option>
          <option>Pizza</option>
          <option>Burger</option>
          <option>Chicken</option>
          <option>Drinks</option>
          <option>Dessert</option>
        </select>
      </div>

      {filteredMenu.length === 0 ? (
        <h2 className="text-center text-gray-500 text-xl">
          No Food Available
        </h2>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {filteredMenu.map((item) => (
            <div
              key={item._id}
              className="bg-white rounded-lg shadow-lg overflow-hidden"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-56 object-cover"
              />

              <div className="p-4">
                <h2 className="text-2xl font-bold">{item.name}</h2>

                <p className="text-red-600 font-bold text-lg mt-2">
                  ₹{item.price}
                </p>

                <p className="text-gray-600 mt-2">
                  {item.category}
                </p>

                <p className="text-gray-700 mt-3">
                  {item.description}
                </p>

                <button
                  onClick={() => addToCart(item)}
                  className="mt-5 w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700"
                >
                  Add To Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Menu;