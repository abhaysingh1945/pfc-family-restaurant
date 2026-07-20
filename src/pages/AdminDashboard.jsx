import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function AdminDashboard() {
  const [dashboard, setDashboard] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    preparing: 0,
    ready: 0,
    delivered: 0,
    cancelled: 0,
  });

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/orders/dashboard",
        {
          headers: {
            Authorization: token,
          },
        }
      );

      setDashboard(res.data);
    } catch (err) {
      console.log(err);

      if (err.response?.status === 401) {
        alert("Session Expired! Please Login Again.");
        localStorage.removeItem("token");
        window.location.href = "/login";
      }
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-4xl font-bold text-center text-red-600 mb-10">
        📊 Admin Dashboard
      </h1>

      {/* Dashboard Cards */}

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold">📦 Total Orders</h2>
          <p className="text-4xl mt-4">{dashboard.totalOrders}</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold">💰 Revenue</h2>
          <p className="text-4xl mt-4">
            ₹{dashboard.totalRevenue}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold">🍔 Preparing</h2>
          <p className="text-4xl mt-4">{dashboard.preparing}</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold">✅ Ready</h2>
          <p className="text-4xl mt-4">{dashboard.ready}</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold">🚚 Delivered</h2>
          <p className="text-4xl mt-4">{dashboard.delivered}</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold">❌ Cancelled</h2>
          <p className="text-4xl mt-4">{dashboard.cancelled}</p>
        </div>

      </div>

      {/* Admin Actions */}

      <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 mt-10">

        <Link
          to="/admin-orders"
          className="bg-blue-600 hover:bg-blue-700 text-white text-center py-4 rounded-xl font-bold shadow-lg transition"
        >
          📦 Manage Orders
        </Link>

        <Link
          to="/menu-admin"
          className="bg-green-600 hover:bg-green-700 text-white text-center py-4 rounded-xl font-bold shadow-lg transition"
        >
          🍔 Manage Menu
        </Link>

        <Link
          to="/admin-bookings"
          className="bg-purple-600 hover:bg-purple-700 text-white text-center py-4 rounded-xl font-bold shadow-lg transition"
        >
          📅 Manage Bookings
        </Link>

        <Link
          to="/payment-settings"
          className="bg-yellow-500 hover:bg-yellow-600 text-white text-center py-4 rounded-xl font-bold shadow-lg transition"
        >
          💳 Payment Settings
        </Link>

        <button
          onClick={logout}
          className="bg-red-600 hover:bg-red-700 text-white py-4 rounded-xl font-bold shadow-lg transition"
        >
          🚪 Logout
        </button>

      </div>

    </div>
  );
}

export default AdminDashboard;