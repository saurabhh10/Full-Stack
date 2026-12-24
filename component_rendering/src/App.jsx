
const App = () => {
  const products = [
    { id: 1, name: "Laptop", price: "₹45,000" },
    { id: 2, name: "Smartphone", price: "₹20,000" },
    { id: 3, name: "Headphones", price: "₹2,500" },
    { id: 4, name: "Smart Watch", price: "₹3,500" }
  ];

  return (
    <>
      {}
      <header className="bg-black text-white p-6 text-center">
        <h1 className="text-3xl font-bold tracking-widest">
          AURORA
        </h1>
        <p className="text-gray-300 mt-2">
          Welcome to Aurora Shopping Store
        </p>
      </header>

      
      <div className="p-8">
        <h2 className="text-2xl font-bold mb-6 text-center">
          Our Products
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {products.map((product) => (
            <div
              key={product.id}
              className="border rounded-lg p-6 shadow-md text-center hover:shadow-xl"
            >
              <h3 className="text-xl font-bold">
                {product.name}
              </h3>

              <p className="text-gray-600 mt-3">
                {product.price}
              </p>

                <button className="bg-yellow-300 hover:bg-green-900 text-white px-5 py-2 rounded-lg mt-4">
                     AddToCart
               </button>

            </div>
          ))}

        </div>
      </div>
    </>
  );
};

export default App;
