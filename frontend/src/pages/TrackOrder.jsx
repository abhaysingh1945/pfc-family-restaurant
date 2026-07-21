import { useState } from "react";
import axios from "axios";

function TrackOrder() {
  const [orderId, setOrderId] = useState("");
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");

  const searchOrder = async () => {
    try {
      setError("");

      const res = await axios.get(
        `http://localhost:5000/api/orders/track/${orderId}`
      );

      setOrder(res.data.order);
    } catch (err) {
      setOrder(null);
      setError("Order Not Found");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10">

      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg p-8">

        <h1 className="text-4xl font-bold text-center text-red-600 mb-8">
          🍽 Track Your Order
        </h1>

        <input
          type="text"
          placeholder="Enter Order ID"
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
          className="w-full border p-3 rounded-lg"
        />

        <button
          onClick={searchOrder}
          className="w-full bg-red-600 text-white py-3 rounded-lg mt-4 hover:bg-red-700"
        >
          Track Order
        </button>

        {error && (
          <p className="text-red-600 mt-4 font-semibold">
            {error}
          </p>
        )}

        {order && (
          <div className="mt-8">

            <div className="grid md:grid-cols-2 gap-4">

              <div className="bg-gray-100 p-4 rounded-lg">
                <p>
                  <strong>Order ID</strong>
                </p>

                <p>{order.orderId}</p>
              </div>

              <div className="bg-gray-100 p-4 rounded-lg">
                <p>
                  <strong>Customer</strong>
                </p>

                <p>{order.customerName}</p>
              </div>

              <div className="bg-gray-100 p-4 rounded-lg">
                <p>
                  <strong>Phone</strong>
                </p>

                <p>{order.phone}</p>
              </div>

              <div className="bg-gray-100 p-4 rounded-lg">
                <p>
                  <strong>Pickup Time</strong>
                </p>

                <p>{order.pickupTime || "Not Selected"}</p>
              </div>

              <div className="bg-gray-100 p-4 rounded-lg">
                <p>
                  <strong>Total Amount</strong>
                </p>

                <p>₹{order.totalAmount}</p>
              </div>

              <div className="bg-gray-100 p-4 rounded-lg">
                <p>
                  <strong>Order Status</strong>
                </p>

                <span
                  className={`px-3 py-1 rounded-full text-white ${
                    order.status === "Delivered"
                      ? "bg-green-600"
                      : order.status === "Ready"
                      ? "bg-blue-600"
                      : order.status === "Cancelled"
                      ? "bg-red-600"
                      : "bg-yellow-500"
                  }`}
                >
                  {order.status}
                </span>
              </div>

              <div className="bg-gray-100 p-4 rounded-lg md:col-span-2">
                <p>
                  <strong>Payment Status</strong>
                </p>

                <span
                  className={`px-3 py-1 rounded-full text-white ${
                    order.paymentStatus === "Approved"
                      ? "bg-green-600"
                      : order.paymentStatus === "Rejected"
                      ? "bg-red-600"
                      : "bg-yellow-500"
                  }`}
                >
                  {order.paymentStatus}
                </span>
              </div>

            </div>

            <hr className="my-6"/>

            <h2 className="text-2xl font-bold mb-4">
              Ordered Items
            </h2>
                        {order.items && order.items.length > 0 ? (
              <div className="space-y-3">
                {order.items.map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between border-b pb-2"
                  >
                    <div>
                      <p className="font-semibold">
                        {item.name}
                      </p>

                      <p className="text-gray-500">
                        Qty : {item.quantity}
                      </p>
                    </div>

                    <p className="font-bold">
                      ₹{item.price * item.quantity}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p>No Items Found</p>
            )}

            <hr className="my-6" />

            <div className="bg-gray-100 rounded-lg p-4">

              <h2 className="text-2xl font-bold mb-3">
                Payment Screenshot
              </h2>

              {order.paymentScreenshot ? (
                <img
                  src={order.paymentScreenshot}
                  alt="Payment Screenshot"
                  className="w-full max-h-96 object-contain rounded-lg border"
                />
              ) : (
                <p className="text-red-600">
                  Payment Screenshot Not Uploaded
                </p>
              )}

            </div>

            <div className="bg-gray-100 rounded-lg p-4 mt-6">

              <h2 className="text-xl font-bold mb-2">
                Customer Note
              </h2>

              <p>
                {order.note
                  ? order.note
                  : "No special instructions."}
              </p>

            </div>

            <div className="mt-6 text-center">

              <p className="text-lg font-bold text-green-600">
                Thank you for ordering with us ❤️
              </p>

              <p className="text-gray-600 mt-2">
                Please keep your Order ID safe until your order is delivered.
              </p>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}

export default TrackOrder;