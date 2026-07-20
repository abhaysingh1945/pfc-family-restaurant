import { useEffect, useState } from "react";
import axios from "axios";

function AdminBookings() {
  const [bookings, setBookings] = useState([]);

  const token = localStorage.getItem("token");

  const fetchBookings = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/bookings",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setBookings(res.data);
    } catch (error) {
      console.log(error);
      alert("Failed to load bookings");
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await axios.put(
        `http://localhost:5000/api/bookings/${id}`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchBookings();
    } catch (error) {
      console.log(error);
      alert("Status update failed");
    }
  };

  const deleteBooking = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this booking?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `http://localhost:5000/api/bookings/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchBookings();
    } catch (error) {
      console.log(error);
      alert("Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-4xl font-bold text-center text-red-600 mb-8">
        📅 Manage Table Bookings
      </h1>

      <div className="overflow-x-auto">

        <table className="w-full bg-white rounded-xl shadow-lg">

          <thead className="bg-red-600 text-white">
            <tr>
              <th className="p-4">Name</th>
              <th className="p-4">Phone</th>
              <th className="p-4">Guests</th>
              <th className="p-4">Date</th>
              <th className="p-4">Time</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>

            {bookings.length === 0 ? (
              <tr>
                <td
                  colSpan="7"
                  className="text-center p-6 text-gray-500"
                >
                  No Bookings Found
                </td>
              </tr>
            ) : (
              bookings.map((booking) => (
                <tr
                  key={booking._id}
                  className="text-center border-b hover:bg-gray-50"
                >
                  <td className="p-4">{booking.name}</td>

                  <td className="p-4">{booking.phone}</td>

                  <td className="p-4">{booking.guests}</td>

                  <td className="p-4">{booking.date}</td>

                  <td className="p-4">{booking.time}</td>

                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-white text-sm font-semibold
                        ${
                          booking.status === "Accepted"
                            ? "bg-green-600"
                            : booking.status === "Rejected"
                            ? "bg-red-600"
                            : "bg-yellow-500"
                        }`}
                    >
                      {booking.status}
                    </span>
                  </td>

                  <td className="p-4">

                    <div className="flex justify-center gap-2">

                      <button
                        onClick={() =>
                          updateStatus(
                            booking._id,
                            "Accepted"
                          )
                        }
                        className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded"
                      >
                        ✅ Accept
                      </button>

                      <button
                        onClick={() =>
                          updateStatus(
                            booking._id,
                            "Rejected"
                          )
                        }
                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
                      >
                        ❌ Reject
                      </button>

                      <button
                        onClick={() =>
                          deleteBooking(booking._id)
                        }
                        className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                      >
                        🗑 Delete
                      </button>

                    </div>

                  </td>

                </tr>
              ))
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default AdminBookings;