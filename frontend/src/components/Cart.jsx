import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

function Cart() {
  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    totalPrice,
  } = useCart();

  console.log("Cart Page:", cart);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-center text-red-600 mb-10">
        🛒 Your Cart
      </h1>

      {/* Debug */}
      <pre className="bg-black text-green-400 p-4 rounded mb-6 overflow-auto">
        {JSON.stringify(cart, null, 2)}
      </pre>

      {cart.length === 0 ? (
        <div className="text-center">
          <h2 className="text-2xl mb-6">
            Your Cart is Empty 😔
          </h2>

          <Link
            to="/menu"
            className="bg-red-600 text-white px-6 py-3 rounded-lg"
          >
            Back to Menu
          </Link>
        </div>
      ) : (
        <div className="max-w-5xl mx-auto">
          {cart.map((item) => (
            <div
              key={item._id}
              className="bg-white rounded-xl shadow-lg p-6 flex justify-between items-center mb-5"
            >
              <div>
                <h2 className="text-2xl font-bold">{item.name}</h2>

                <p className="text-red-600 text-lg">
                  ₹{item.price}
                </p>

                <p className="text-gray-600">
                  {item.category}
                </p>

                <p className="text-gray-500">
                  Quantity: {item.quantity}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => decreaseQuantity(item._id)}
                  className="bg-gray-300 px-3 py-1 rounded"
                >
                  -
                </button>

                <span className="font-bold text-lg">
                  {item.quantity}
                </span>

                <button
                  onClick={() => increaseQuantity(item._id)}
                  className="bg-gray-300 px-3 py-1 rounded"
                >
                  +
                </button>

                <button
                  onClick={() => removeFromCart(item._id)}
                  className="bg-red-600 text-white px-4 py-2 rounded"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div className="text-right mt-8">
            <h2 className="text-3xl font-bold mb-5">
              Total : ₹{totalPrice}
            </h2>

            <Link
              to="/checkout"
              className="bg-green-600 text-white px-8 py-3 rounded-lg"
            >
              Proceed to Checkout
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;