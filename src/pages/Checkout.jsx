import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useCartStore } from "../store/cartStore";
import { Link } from "react-router-dom";

const checkoutSchema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  address: z.string().min(5, "Please enter your delivery address"),
  city: z.string().min(2, "Please enter your city"),
});

function Checkout() {
  const cart = useCartStore((state) => state.cart);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(checkoutSchema),
  });

  const total = cart.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );

  const onSubmit = (data) => {
    console.log("Customer information:", data);
    alert("Order placed successfully!");
  };

  return (
    <div className="min-h-screen bg-[#f5f1e8] py-12 px-6">

      {/* PAGE HEADER */}
      <div className="max-w-6xl mx-auto mb-10">
        <Link
          to="/cart"
          className="text-sm text-gray-600 hover:text-black"
        >
          ← Back to Cart
        </Link>

        <h1 className="text-4xl md:text-5xl font-black text-gray-900 mt-5">
          Checkout
        </h1>

        <p className="text-gray-500 mt-2">
          Complete your order details below.
        </p>
      </div>

      {/* CHECKOUT CONTENT */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

        {/* YOUR INFORMATION */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 max-w-xl mx-auto w-full">

          <h2 className="text-2xl font-black text-gray-900 text-center mb-2">
            Your Information
          </h2>

          <p className="text-gray-500 text-center text-sm mb-8">
            Enter your details for delivery.
          </p>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5"
          >

            {/* NAME */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Full Name
              </label>

              <input
                {...register("name")}
                type="text"
                placeholder="Enter your full name"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-black focus:ring-1 focus:ring-black"
              />

              {errors.name && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* EMAIL */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Email
              </label>

              <input
                {...register("email")}
                type="email"
                placeholder="you@example.com"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-black focus:ring-1 focus:ring-black"
              />

              {errors.email && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* PHONE */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Phone Number
              </label>

              <input
                {...register("phone")}
                type="tel"
                placeholder="08012345678"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-black focus:ring-1 focus:ring-black"
              />

              {errors.phone && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.phone.message}
                </p>
              )}
            </div>{/* ADDRESS */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                Delivery Address
              </label>

              <textarea
                {...register("address")}
                placeholder="Enter your delivery address"
                rows="4"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none resize-none focus:border-black focus:ring-1 focus:ring-black"
              />

              {errors.address && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.address.message}
                </p>
              )}
            </div>

            {/* CITY */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                City
              </label>

              <input
                {...register("city")}
                type="text"
                placeholder="Enter your city"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-black focus:ring-1 focus:ring-black"
              />

              {errors.city && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.city.message}
                </p>
              )}
            </div>

            {/* PLACE ORDER */}
            <button
              type="submit"
              className="w-full bg-black text-white py-4 rounded-lg font-bold hover:bg-gray-800 transition mt-3"
            >
              Place Order
            </button>

          </form>
        </div>

        {/* ORDER SUMMARY */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 max-w-xl mx-auto w-full">

          <h2 className="text-2xl font-black text-gray-900 mb-6">
            Order Summary
          </h2>

          {cart.length === 0 ? (

            <div className="text-center py-10">

              <p className="text-gray-500">
                Your cart is empty.
              </p>

              <Link
                to="/"
                className="inline-block mt-5 bg-black text-white px-6 py-3 rounded-lg font-bold"
              >
                Start Shopping
              </Link>

            </div>

          ) : (

            <div className="space-y-5">

              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 border-b border-gray-200 pb-5"
                >

                  <div className="w-20 h-20 bg-gray-50 rounded-lg flex items-center justify-center p-2">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div className="flex-1 min-w-0">

                    <h3 className="font-bold text-gray-900 line-clamp-2">
                      {item.title}
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                      ${item.price.toFixed(2)} × {item.quantity || 1}
                    </p>

                  </div>

                  <p className="font-bold text-gray-900">
                    $
                    {(
                      item.price * (item.quantity || 1)
                    ).toFixed(2)}
                  </p>

                </div>
              ))}

              {/* TOTAL */}
              <div className="border-t border-gray-200 pt-6 mt-6">

                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-700">
                    Total
                  </span>

                  <span className="text-3xl font-black text-gray-900">
                    ${total.toFixed(2)}
                  </span>
                </div>

              </div>

            </div>

          )}

        </div>

      </div>
    </div>
  );
}

export default Checkout;