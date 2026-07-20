import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function MenuAdmin() {
  const navigate = useNavigate();

  const [menu, setMenu] = useState([]);

  const [food, setFood] = useState({
    name: "",
    price: "",
    image: null,
    category: "",
    description: "",
  });

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    getMenu();
  }, []);

  const getMenu = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/menu"
      );

      setMenu(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    if (e.target.name === "image") {
      setFood({
        ...food,
        image: e.target.files[0],
      });
    } else {
      setFood({
        ...food,
        [e.target.name]: e.target.value,
      });
    }
  };
    const addFood = async () => {
    try {
      const token = localStorage.getItem("token");

      const formData = new FormData();

formData.append("name", food.name);
formData.append("price", food.price);
formData.append("category", food.category);
formData.append("description", food.description);

if (food.image) {
  formData.append("image", food.image);
}

console.log(food);

for (let pair of formData.entries()) {
  console.log(pair[0], pair[1]);

      }

      await axios.post(
        "http://localhost:5000/api/menu",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("✅ Food Added Successfully");

      setFood({
        name: "",
        price: "",
        image: null,
        category: "",
        description: "",
      });

      getMenu();
    } catch (err) {
      console.log(err);
      alert("❌ Failed");
    }
  };

  const editFood = (item) => {
    setFood({
      name: item.name,
      price: item.price,
      image: null,
      category: item.category,
      description: item.description,
    });

    setEditId(item._id);
  };

  const updateFood = async () => {
    try {
      const token = localStorage.getItem("token");

      const formData = new FormData();

      formData.append("name", food.name);
      formData.append("price", food.price);
      formData.append("category", food.category);
      formData.append("description", food.description);

      if (food.image) {
        formData.append("image", food.image);
      }

      await axios.put(
        `http://localhost:5000/api/menu/${editId}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
         
          },
        }
      );

      alert("✅ Food Updated Successfully");

      setFood({
        name: "",
        price: "",
        image: null,
        category: "",
        description: "",
      });

      setEditId(null);

      getMenu();
    } catch (err) {
      console.log(err.response?.data || err);

      alert(
        err.response?.data?.message || "❌ Update Failed"
      );
    }
  };

  const deleteFood = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await axios.delete(
        `http://localhost:5000/api/menu/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("✅ Food Deleted");

      getMenu();
    } catch (err) {
      console.log(err);
      alert("❌ Delete Failed");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };
    return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-red-600">
          🍔 Menu Management
        </h1>

        <button
          onClick={logout}
          className="bg-red-600 text-white px-5 py-2 rounded hover:bg-red-700"
        >
          Logout
        </button>
      </div>

      <div className="bg-white p-6 rounded-lg shadow mb-8">

        <input
          type="text"
          name="name"
          placeholder="Food Name"
          value={food.name}
          onChange={handleChange}
          className="border p-2 w-full mb-3 rounded"
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={food.price}
          onChange={handleChange}
          className="border p-2 w-full mb-3 rounded"
        />

        <input
          type="file"
          name="image"
          accept="image/*"
          onChange={handleChange}
          className="border p-2 w-full mb-3 rounded"
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={food.category}
          onChange={handleChange}
          className="border p-2 w-full mb-3 rounded"
        />

        <textarea
          name="description"
          placeholder="Description"
          value={food.description}
          onChange={handleChange}
          className="border p-2 w-full mb-3 rounded"
        />

        {editId ? (
          <div className="flex gap-3">
            <button
              onClick={updateFood}
              className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
            >
              Update Food
            </button>

            <button
              onClick={() => {
                setEditId(null);
                setFood({
                  name: "",
                  price: "",
                  image: null,
                  category: "",
                  description: "",
                });
              }}
              className="bg-gray-600 text-white px-6 py-2 rounded hover:bg-gray-700"
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            onClick={addFood}
            className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
          >
            Add Food
          </button>
        )}
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {menu.map((item) => (
          <div
            key={item._id}
            className="bg-white rounded-lg shadow p-4"
          >
            <img
              src={item.image}
              alt={item.name}
              className="h-40 w-full object-cover rounded"
            />

            <h2 className="text-xl font-bold mt-3">
              {item.name}
            </h2>

            <p className="font-semibold text-lg">
              ₹{item.price}
            </p>

            <p className="text-gray-700">
              {item.category}
            </p>

            <p className="text-gray-600 mt-2">
              {item.description}
            </p>

            <div className="flex gap-3 mt-4">
              <button
                onClick={() => editFood(item)}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Edit
              </button>

              <button
                onClick={() => deleteFood(item._id)}
                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
          </div>
  );
}

export default MenuAdmin;