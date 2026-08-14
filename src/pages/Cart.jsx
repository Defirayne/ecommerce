import { Link } from "react-router-dom";
import { useCartStore } from "../store/cartStore";

function Cart() {
  const cart = useCartStore((state) => state.cart);
  const clearCart = useCartStore((state) => state.clearCart);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-5xl mx-auto">

        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-black text-gray-900">
            Your Cart
          </h1>

          <Link
            to="/"
            className="text-sm font-medium text-gray-600 hover:text-black"
          >
            Continue Shopping
          </Link>
        </div>

        {cart.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center shadow-sm">
            <h2 className="text-2xl font-bold text-gray-800">
              Your cart is empty
            </h2>

            <p className="text-gray-500 mt-2">
              Add some products to your cart first.
            </p>

            <Link
              to="/"
              className="inline-block mt-6 bg-black text-white px-6 py-3 rounded-lg font-bold"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm p-6">

            <div className="space-y-6">

              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-5 border-b pb-6"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-24 h-24 object-contain"
                  />

                  <div className="flex-1">
                    <h2 className="font-bold text-gray-900">
                      {item.title}
                    </h2>

                    <p className="text-gray-500 mt-1">
                      ${item.price.toFixed(2)} × {item.quantity}
                    </p>
                  </div>

                  <p className="font-bold text-lg">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}

            </div>

            {/* TOTAL */}
            <div className="flex justify-between items-center mt-8">
              <span className="text-xl font-bold">
                Total
              </span>

              <span className="text-2xl font-black">
                ${total.toFixed(2)}
              </span>
            </div>

            {/* BUTTONS */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8">

              <button
                onClick={clearCart}
                className="flex-1 border border-red-500 text-red-500 py-3 rounded-lg font-bold hover:bg-red-50 transition"
              >
                Clear Cart
              </button>

              <Link
                to="/checkout"
                className="flex-1 text-center bg-black text-white py-3 rounded-lg font-bold hover:bg-gray-800 transition"
              >
                Proceed to Checkout
              </Link>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}

export default Cart;