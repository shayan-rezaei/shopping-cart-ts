import { useQuery } from "@tanstack/react-query";
import { BeatLoader } from "react-spinners";
import { MdAddShoppingCart } from "react-icons/md";
import useCartStore from "../stores/useCartStore";
import { Link } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";

import Footer from "./Footer";

type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
};

const Products = () => {
  const addToCart = useCartStore((state) => state.addToCart);

  const queryKey = ["products"];
  const queryFn = () => {
    return fetch("https://fakestoreapi.com/products").then((res) => res.json());
  };

  const {
    data: products,
    isPending,
    isError,
  } = useQuery({ queryKey, queryFn });

  const handleCart = (product: Product) => {
    addToCart(product);
    toast.success("Product successfully added to cart.");
  };

  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />
      <div className="container mx-auto mt-16 mb-28 text-xl font-bold">
        <h1 className="ml-5">Products</h1>
        {isPending ? (
          <div className="container mx-auto mt-12 mb-5 flex h-[36rem] w-full items-center justify-center">
            <BeatLoader color="#347eff" />
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {products?.map((product: Product) => (
              <div
                key={product.id}
                className="mt-10 rounded-xl p-4 shadow-xl transition-all duration-300 hover:shadow-2xl"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="mx-auto h-48 transition-all duration-300 hover:scale-125"
                />
                <div className="mb-5 h-20" dir="ltr">
                  <h1 className="mt-5 text-sm">{product.title}</h1>
                  <span className="text-sm text-gray-500">
                    {product.price} $
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <Link
                    to={`${product.id}`}
                    className="cursor-pointer rounded-lg bg-blue-500 px-8 py-2 text-sm font-medium text-white transition-all duration-300 hover:bg-blue-600 hover:shadow-lg xl:px-16"
                  >
                    More details
                  </Link>
                  <div
                    onClick={() => handleCart(product)}
                    className="cursor-pointer rounded-full p-2 transition-all duration-300 hover:bg-gray-200"
                  >
                    <MdAddShoppingCart className="text-2xl" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      {!isPending && !isError && <Footer />}
    </>
  );
};

export default Products;
