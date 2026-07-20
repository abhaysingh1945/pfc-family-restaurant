import { Link, useLocation } from "react-router-dom";

function OrderSuccess() {
  const location = useLocation();

  const order = location.state?.order;

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <div className="bg-white p-8 rounded-xl shadow-lg w-[500px] text-center">

        <h1 className="text-4xl font-bold text-green-600 mb-5">
          ✅ Order Placed Successfully
        </h1>

        {order ? (
          <>
            <h2 className="text-2xl font-bold mb-3">
              Order ID
            </h2>

            <p className="text-red-600 text-3xl font-bold mb-6">
              {order.orderId}
            </p>

            <p className="mb-2">
              <strong>Name:</strong> {order.customerName}
            </p>

            <p className="mb-2">
              <strong>Phone:</strong> {order.phone}
            </p>

            <p className="mb-2">
              <strong>Total:</strong> ₹{order.totalAmount}
            </p>

            <p className="mb-6">
              <strong>Status:</strong> {order.status}
            </p>

            <p className="text-blue-600">
              Please show this Order ID at the restaurant counter.
            </p>
          </>
        ) : (
          <p>No Order Found</p>
        )}

        <Link
          to="/"
          className="inline-block mt-8 bg-red-600 text-white px-6 py-3 rounded-lg"
        >
          Back Home
        </Link>

      </div>
    </div>
  );
}

export default OrderSuccess;