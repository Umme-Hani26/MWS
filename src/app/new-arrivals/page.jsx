import products from "@/data/products";
import ProductCard from "@/components/home/ProductCard";

const NewArrivals = () => {
  const newProducts = products.filter(
    (product) => product.isNewArrival === true,
  );

  return (
    <main className="bg-[#FAF9F6] min-h-screen py-10 md:py-14">
      <div className="max-w-7xl mx-auto px-4">
        {/* Page Heading */}
        <div className="mb-8">
          <p className="text-sm text-[#013F8C] font-medium mb-2">
            DISCOVER OUR LATEST COLLECTION
          </p>

          <h1 className="text-2xl md:text-3xl font-semibold text-[#013F8C]">
            New Arrivals
          </h1>

          <p className="text-sm text-gray-500 mt-2">
            Explore our latest additions at MWS.
          </p>
        </div>

        {/* Products */}
        {newProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {newProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <h2 className="text-lg font-semibold text-gray-700">
              No New Arrivals Yet
            </h2>
            <p className="text-sm text-gray-500 mt-2">
              New products are coming soon!
            </p>
          </div>
        )}
      </div>
    </main>
  );
};

export default NewArrivals;
