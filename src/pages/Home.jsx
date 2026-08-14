import { useEffect, useState } from "react";
import { getProducts } from "../services/api";
import ProductCard from "../components/ProductCard";
import { useCartStore } from "../store/cartStore";
import { useSearchParams } from "react-router-dom";

function Home() {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");

  const [searchParams] = useSearchParams();

  const searchQuery = searchParams.get("search") || "";

  const addToCart = useCartStore((state) => state.addToCart);

  useEffect(() => {
    getProducts().then((data) => {
      setProducts(data);
    });
  }, []);

  const categories = [
    "all",
    ...new Set(products.map((product) => product.category)),
  ];

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "all" ||
      product.category === selectedCategory;

    const searchText = searchQuery.toLowerCase();

    const matchesSearch =
      product.title.toLowerCase().includes(searchText) ||
      product.category.toLowerCase().includes(searchText);

    return matchesCategory && matchesSearch;
  });

  return (
    <main className="w-full bg-white">

      {/* HERO */}
      <section className="relative w-full h-[550px] md:h-[650px] overflow-hidden">

        <img
          src="/rayne-fashion.jpeg"
          alt="Rayne Fashion"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/35"></div>

        <div className="relative z-10 h-full max-w-[1500px] mx-auto px-8 md:px-16 flex items-center">

          <div className="max-w-xl text-white">

            <p className="text-sm md:text-base font-bold tracking-[0.35em] mb-5">
              NEW COLLECTION
            </p>

            <div className="w-20 h-[3px] bg-[#7A1F3D] mb-6"></div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.9] tracking-tight">
              ELEVATE
              <br />
              YOUR STYLE.
            </h1>

            <p className="mt-7 text-base md:text-lg text-white/90 max-w-md leading-relaxed">
              Discover timeless pieces, modern details and effortless
              fashion designed for the way you live.
            </p>

            <a
              href="#products"
              className="inline-flex items-center gap-4 mt-8 bg-[#7A1F3D] hover:bg-[#5f1730] text-white px-8 py-4 font-bold tracking-widest transition"
            >
              SHOP NOW
              <span className="text-xl">→</span>
            </a>

          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="max-w-[1400px] mx-auto px-6 md:px-10 py-20">

        <div className="text-center max-w-2xl mx-auto">

          <p className="text-xs font-bold tracking-[0.3em] text-[#7A1F3D] uppercase">
            RAYNE FASHION
          </p>

          <h2 className="mt-4 text-4xl md:text-5xl font-black text-gray-900">
            STYLE THAT SPEAKS
          </h2>

          <p className="mt-5 text-gray-500 leading-relaxed">
            Explore our carefully selected collection of fashion,
            accessories and everyday essentials.
          </p>

        </div>
      </section>

      {/* CATEGORIES */}
      <section
        id="categories"
        className="max-w-[1400px] mx-auto px-6 md:px-10 pb-20"
      >

        <div className="mb-8">

          <p className="text-xs font-bold tracking-[0.25em] text-[#7A1F3D] uppercase">
            Explore
          </p>

          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mt-2">
            SHOP BY CATEGORY
          </h2>

        </div>

        <div className="flex flex-wrap gap-3">

          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 text-sm font-bold tracking-wide capitalize border transition ${
                selectedCategory === category? "bg-[#7A1F3D] border-[#7A1F3D] text-white"
                  : "bg-white border-gray-300 text-gray-700 hover:border-[#7A1F3D] hover:text-[#7A1F3D]"
              }`}
            >
              {category === "all" ? "All Products" : category}
            </button>
          ))}

        </div>

      </section>

      {/* PRODUCTS */}
      <section
        id="products"
        className="bg-gray-50 py-20"
      >

        <div className="max-w-[1400px] mx-auto px-6 md:px-10">

          <div className="flex items-end justify-between mb-10">

            <div>

              <p className="text-xs font-bold tracking-[0.25em] text-[#7A1F3D] uppercase">
                Our Collection
              </p>

              <h2 className="text-3xl md:text-4xl font-black text-gray-900 mt-2">
                FEATURED PRODUCTS
              </h2>

              {searchQuery && (
                <p className="text-sm text-gray-500 mt-3">
                  Showing results for "{searchQuery}"
                </p>
              )}

            </div>

            <p className="hidden sm:block text-sm text-gray-500">
              {filteredProducts.length} products
            </p>

          </div>

          {filteredProducts.length > 0 ? (

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={addToCart}
                />
              ))}

            </div>

          ) : (

            <div className="text-center py-20">

              <p className="text-xl font-bold text-gray-700">
                No products found
              </p>

              <p className="text-gray-500 mt-2">
                Try searching for something else.
              </p>

            </div>

          )}

        </div>

      </section>

      {/* BOTTOM BANNER */}
      <section className="bg-[#171717] text-white">

        <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-24 text-center">

          <p className="text-xs font-bold tracking-[0.35em] text-gray-400">
            RAYNE FASHION
          </p>

          <h2 className="mt-5 text-4xl md:text-6xl font-black">
            YOUR STYLE.
            <br />
            YOUR STATEMENT.
          </h2>

          <a
            href="#products"
            className="inline-block mt-9 border border-white px-9 py-4 font-bold tracking-widest hover:bg-white hover:text-black transition"
          >
            EXPLORE COLLECTION
          </a>

        </div>

      </section>

    </main>
  );
}

export default Home;