import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCartStore } from "../store/cartStore";

function Navbar() {
  const cart = useCartStore((state) => state.cart);
  const navigate = useNavigate();

  const [search, setSearch] = useState("");

  const cartCount = cart.reduce(
    (total, item) => total + (item.quantity || 1),
    0
  );

  const handleSearch = (e) => {
    e.preventDefault();

    const query = search.trim();

    if (query) {
      navigate(`/?search=${encodeURIComponent(query)}#products`);
    } else {
      navigate("/#products");
    }
  };

  return (
    <header className="w-full bg-white">

      {/* TOP HEADER */}
      <div className="border-b border-gray-200">
        <div className="max-w-[1500px] mx-auto px-6 md:px-10 py-6 flex items-center justify-between gap-8">

          {/* LOGO */}
          <Link
            to="/"
            className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-[#7A1F3D] whitespace-nowrap"
          >
            RAYNE FASHION
          </Link>

          {/* SEARCH */}
          <form
            onSubmit={handleSearch}
            className="hidden md:flex flex-1 max-w-xl"
          >
            <div className="w-full border border-gray-300 rounded-full px-5 py-3 flex items-center focus-within:border-[#7A1F3D] transition">

              <button
                type="submit"
                className="text-gray-400 mr-3 text-xl"
              >
                ⌕
              </button>

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search for products, categories..."
                className="w-full outline-none text-sm text-gray-700 bg-transparent"
              />

            </div>
          </form>

          {/* ICONS */}
          <div className="flex items-center gap-5 text-gray-800">


            <Link
              to="/cart"
              className="relative text-xl hover:text-[#7A1F3D]"
            >
              ♧

              <span className="absolute -top-3 -right-3 w-5 h-5 rounded-full bg-[#7A1F3D] text-white text-[10px] flex items-center justify-center">
                {cartCount}
              </span>
            </Link>

          </div>
        </div>
      </div>

      {/* NAVIGATION */}
      <div className="border-b border-gray-200">
        <nav className="max-w-[1500px] mx-auto px-6 md:px-10 py-4 flex justify-center items-center gap-8 md:gap-12">

          <Link
            to="/"
            className="text-xs md:text-sm font-bold tracking-[0.15em] hover:text-[#7A1F3D]"
          >
            HOME
          </Link>

          <a
            href="/#categories"
            className="text-xs md:text-sm font-bold tracking-[0.15em] hover:text-[#7A1F3D]"
          >
            CATEGORIES
          </a>

          <a
            href="/#products"
            className="text-xs md:text-sm font-bold tracking-[0.15em] hover:text-[#7A1F3D]"
          >
            SHOP
          </a>

          <Link
            to="/cart"
            className="text-xs md:text-sm font-bold tracking-[0.15em] hover:text-[#7A1F3D]"
          >
            CART
          </Link>

        </nav>
      </div>

    </header>
  );
}

export default Navbar;