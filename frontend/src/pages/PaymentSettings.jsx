
import { useEffect, useState } from "react";
import axios from "axios";

function PaymentSettings() {
  const token = localStorage.getItem("token");

  const [form, setForm] = useState({
    restaurantName: "",
    phone: "",
    upiId: "",
    qrCode: "",
  });

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/payment-settings"
      );

      if (res.data) {
        setForm({
          restaurantName: res.data.restaurantName || "",
          phone: res.data.phone || "",
          upiId: res.data.upiId || "",
          qrCode: res.data.qrCode || "",
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setForm({
      ...form,
      [name]: files ? files[0] : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();

    data.append("restaurantName", form.restaurantName);
    data.append("phone", form.phone);
    data.append("upiId", form.upiId);

    if (form.qrCode instanceof File) {
      data.append("qrCode", form.qrCode);
    }

    try {
      await axios.post(
        "http://localhost:5000/api/payment-settings",
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("Payment Settings Saved");
      fetchSettings();
    } catch (error) {
      console.log(error);
      alert("Failed to Save");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-8">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-xl p-8 w-full max-w-lg"
      >
        <h1 className="text-3xl font-bold text-center mb-6">
          💳 Payment Settings
        </h1>

        <input
          type="text"
          name="restaurantName"
          placeholder="Restaurant Name"
          value={form.restaurantName}
          onChange={handleChange}
          className="w-full border p-3 rounded mb-4"
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
          className="w-full border p-3 rounded mb-4"
        />

        <input
          type="text"
          name="upiId"
          placeholder="UPI ID"
          value={form.upiId}
          onChange={handleChange}
          className="w-full border p-3 rounded mb-4"
        />

        <label className="block font-semibold mb-2">
          Upload QR Code
        </label>

        <input
          type="file"
          name="qrCode"
          accept="image/*"
          onChange={handleChange}
          className="w-full border p-3 rounded mb-4"
        />

        {form.qrCode && (
          <div className="flex justify-center mb-4">
            <img
              src={
                typeof form.qrCode === "string"
                  ? form.qrCode
                  : URL.createObjectURL(form.qrCode)
              }
              alt="QR Code"
              className="w-56 h-56 object-contain border rounded-lg"
            />
          </div>
        )}

        <button
          type="submit"
          className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700"
        >
          Save Payment Settings
        </button>
      </form>
    </div>
  );
}

export default PaymentSettings;