function ProductCard({ product, onAddToCart }) {
  return (
    <div className="group bg-white border border-gray-200 overflow-hidden hover:shadow-xl transition duration-300">

      {/* Product image */}
      <div className="h-72 bg-gray-50 flex items-center justify-center p-8">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain group-hover:scale-105 transition duration-300"
        />
      </div>

      {/* Product information */}
      <div className="p-5">

        <p className="text-xs uppercase tracking-wider text-gray-400 mb-2">
          {product.category}
        </p>

        <h2 className="text-base font-semibold text-gray-900 line-clamp-2 min-h-[48px]">
          {product.title}
        </h2>

        <div className="flex items-center justify-between mt-5">

          <span className="text-lg font-bold text-gray-900">
            ${product.price.toFixed(2)}
          </span>

          <button
            onClick={() => onAddToCart(product)}
            className="bg-black text-white px-4 py-2 text-sm font-semibold hover:bg-gray-800 transition"
          >
            Add
          </button>

        </div>
      </div>

    </div>
  );
}

export default ProductCard;