import axios from "axios";
import { useCart } from "../context/CartContext";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Checkout() {
  const { cart, totalPrice } = useCart();
  const navigate = useNavigate();

  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    pickupTime: "",
    note: "",
  });

  const [payment, setPayment] = useState({
    restaurantName: "",
    phone: "",
    upiId: "",
    qrCode: "",
  });

  const [screenshot, setScreenshot] = useState(null);

  useEffect(() => {
    fetchPaymentSettings();
  }, []);

  const fetchPaymentSettings = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/payment-settings"
      );

      if (res.data) {
        setPayment(res.data);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value,
    });
  };

  const handleScreenshot = (e) => {
    setScreenshot(e.target.files[0]);
  };

  const handleOrder = async () => {
    try {
      const formData = new FormData();

      formData.append("customerName", customer.name);
      formData.append("phone", customer.phone);
      formData.append("pickupTime", customer.pickupTime);
      formData.append("note", customer.note);
      formData.append("items", JSON.stringify(cart));
      formData.append("totalAmount", totalPrice);

      if (screenshot) {
        formData.append("paymentScreenshot", screenshot);
      }

      const response = await axios.post(
        "http://localhost:5000/api/orders/place-order",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (response.data.success) {
        alert("✅ Order Placed Successfully");

        navigate("/order-success", {
          state: {
            order: response.data.order,
          },
        });
      }
    } catch (error) {
      console.log(error);
      alert("❌ Order Failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8">

        <h1 className="text-4xl font-bold text-center text-red-600 mb-8">
          Checkout
        </h1>

        {cart.length === 0 ? (
          <div className="text-center">
            <h2 className="text-2xl mb-5">
              Cart is Empty
            </h2>

            <Link
              to="/"
              className="bg-red-600 text-white px-6 py-3 rounded-lg"
            >
              Back to Menu
            </Link>
          </div>
        ) : (
          <>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={customer.name}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg mb-4"
            />

            <input
              type="tel"
              name="phone"
              placeholder="Mobile Number"
              value={customer.phone}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg mb-4"
            />

            <input
              type="time"
              name="pickupTime"
              value={customer.pickupTime}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg mb-4"
            />

            <textarea
              name="note"
              placeholder="Special Instructions"
              value={customer.note}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg mb-6"
            />

            <div className="bg-gray-100 rounded-lg p-4 mb-6">
              <h2 className="text-2xl font-bold mb-3">
                Order Summary
              </h2>

              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between mb-2"
                >
                  <span>
                    {item.name} × {item.quantity}
                  </span>

                  <span>
                    ₹{item.price * item.quantity}
                  </span>
                </div>
              ))}

              <hr className="my-3" />

              <h2 className="text-2xl font-bold text-red-600">
                Total : ₹{totalPrice}
              </h2>
            </div>
                        <div className="bg-white border rounded-lg p-6 mb-6">
              <h2 className="text-2xl font-bold text-center mb-4">
                💳 Scan & Pay
              </h2>

              {payment.qrCode && (
                <div className="flex justify-center mb-4">
                  <img
                    src={payment.qrCode}
                    alt="QR Code"
                    className="w-64 h-64 object-contain border rounded-lg"
                  />
                </div>
              )}

              <h3 className="text-center text-xl font-bold">
                {payment.restaurantName}
              </h3>

              <p className="text-center mt-2">
                📞 {payment.phone}
              </p>

              <p className="text-center mb-4">
                🏦 {payment.upiId}
              </p>

              <label className="block font-semibold mb-2">
                Upload Payment Screenshot
              </label>

              <input
                type="file"
                accept="image/*"
                onChange={handleScreenshot}
                className="w-full border p-3 rounded-lg mb-4"
              />

              {screenshot && (
                <img
                  src={URL.createObjectURL(screenshot)}
                  alt="Payment Screenshot"
                  className="w-full max-h-72 object-contain rounded-lg border"
                />
              )}

              <p className="text-red-600 text-center mt-4 font-semibold">
                Scan the QR Code, complete the payment, then upload the payment screenshot.
              </p>
            </div>

            <button
              onClick={handleOrder}
              className="w-full bg-green-600 text-white py-4 rounded-lg text-xl hover:bg-green-700"
            >
              ✅ Place Order
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default Checkout;