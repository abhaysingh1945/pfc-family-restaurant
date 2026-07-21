import { useEffect, useState } from "react";
import axios from "axios";

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [previewImage, setPreviewImage] = useState("");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/orders",
        {
          headers: {
            Authorization: token,
          },
        }
      );

      setOrders(res.data);
    } catch (err) {
      console.log(err);

      if (err.response?.status === 401) {
        alert("Session Expired! Please Login Again.");
        localStorage.removeItem("token");
        window.location.href = "/login";
      }
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:5000/api/orders/${id}`,
        { status },
        {
          headers: {
            Authorization: token,
          },
        }
      );

      fetchOrders();
    } catch (err) {
      console.log(err);
    }
  };

  const updatePaymentStatus = async (id, paymentStatus) => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:5000/api/orders/${id}`,
        { paymentStatus },
        {
          headers: {
            Authorization: token,
          },
        }
      );

      fetchOrders();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-4xl font-bold text-center text-red-600 mb-10">
        Admin Orders
      </h1>

      {previewImage && (
        <div
          className="fixed inset-0 bg-black/80 flex justify-center items-center z-50"
          onClick={() => setPreviewImage("")}
        >
          <img
            src={previewImage}
            alt="Payment"
            className="max-w-[90%] max-h-[90%] rounded-xl"
          />
        </div>
      )}

      {orders.map((order) => (
        <div
          key={order._id}
          className="bg-white rounded-xl shadow-lg p-6 mb-6"
        >
          <div className="flex justify-between items-center mb-4">

            <h2 className="text-2xl font-bold text-red-600">
              {order.orderId}
            </h2>

            <span className="bg-gray-200 px-4 py-2 rounded-full">
              {order.status}
            </span>

          </div>

          <p>
            <strong>Name :</strong> {order.customerName}
          </p>

          <p>
            <strong>Phone :</strong> {order.phone}
          </p>

          <p>
            <strong>Pickup Time :</strong> {order.pickupTime}
          </p>

          <p>
            <strong>Note :</strong> {order.note || "No Note"}
          </p>

          <p className="mt-2">
            <strong>Total :</strong> ₹{order.totalAmount}
          </p>

          <hr className="my-4" />

          <h3 className="font-bold text-lg mb-2">
            Ordered Items
          </h3>

          {order.items.map((item, index) => (
            <div
              key={index}
              className="flex justify-between border-b py-2"
            >
              <span>
                {item.name} × {item.quantity}
              </span>

              <span>
                ₹{item.price * item.quantity}
              </span>
            </div>
          ))}

          <hr className="my-5" />
                    <h3 className="font-bold text-lg mb-3">
            Payment Screenshot
          </h3>

          {order.paymentScreenshot ? (
            <img
              src={order.paymentScreenshot}
              alt="Payment Screenshot"
              onClick={() =>
                setPreviewImage(order.paymentScreenshot)
              }
              className="w-48 h-48 object-cover rounded-lg border cursor-pointer hover:scale-105 transition"
            />
          ) : (
            <p className="text-red-500">
              No Screenshot Uploaded
            </p>
          )}

          <div className="mt-5">
            <p className="font-bold mb-2">
              Payment Status :
              <span
                className={`ml-2 px-3 py-1 rounded-full text-white ${
                  order.paymentStatus === "Approved"
                    ? "bg-green-600"
                    : order.paymentStatus === "Rejected"
                    ? "bg-red-600"
                    : "bg-yellow-500"
                }`}
              >
                {order.paymentStatus}
              </span>
            </p>

            <div className="flex gap-3 mb-5">
              <button
                onClick={() =>
                  updatePaymentStatus(
                    order._id,
                    "Approved"
                  )
                }
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              >
                ✅ Approve Payment
              </button>

              <button
                onClick={() =>
                  updatePaymentStatus(
                    order._id,
                    "Rejected"
                  )
                }
                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
              >
                ❌ Reject Payment
              </button>
            </div>
          </div>

          <hr className="my-5" />

          <h3 className="font-bold mb-2">
            Update Order Status
          </h3>

          <select
            value={order.status}
            onChange={(e) =>
              updateStatus(order._id, e.target.value)
            }
            className="border p-3 rounded-lg w-full"
          >
            <option value="Preparing">
              Preparing
            </option>

            <option value="Ready">
              Ready
            </option>

            <option value="Delivered">
              Delivered
            </option>

            <option value="Cancelled">
              Cancelled
            </option>
          </select>
        </div>
      ))}
    </div>
  );
}

export default AdminOrders;