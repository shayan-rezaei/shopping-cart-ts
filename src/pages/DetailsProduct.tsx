import { useQuery } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import { BeatLoader } from "react-spinners";
import useCartStore from "../stores/useCartStore";
import toast, { Toaster } from "react-hot-toast";
import { IoMdArrowRoundBack } from "react-icons/io";
import { FaCartPlus } from "react-icons/fa6";

import Header from "../components/Header";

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

const DetailsProduct = () => {
  const cart = useCartStore((state) => state.cart);
  const addToCart = useCartStore((state) => state.addToCart);

  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const queryKey = ["product", id];
  const queryFn = () => {
    return fetch(`https://fakestoreapi.com/products/${id}`).then((res) =>
      res.json(),
    );
  };

  const { data: product, isPending } = useQuery({ queryKey, queryFn });

  const handleCart = (product: Product) => {
    addToCart(product);
    toast.success("Product successfully added to cart.");
  };

  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />
      <Header />
      <div className="relative container mx-auto mt-16 mb-5 min-h-[44rem] gap-20 rounded-xl p-10 text-xl shadow-2xl xl:flex">
        {isPending ? (
          <div className="container mx-auto flex w-full items-center justify-center">
            <BeatLoader color="#347eff" />
          </div>
        ) : (
          <>
            <img
              src={product?.image}
              alt={product?.title}
              className="mx-auto mb-5 transition-all duration-300 hover:scale-110 xl:mb-0 xl:max-w-[700px]"
            />
            <div className="space-y-10">
              <div>
                <h1 className="font-bold">Name:</h1>
                <h1>{product?.title}</h1>
              </div>
              <div>
                <h1 className="font-bold">Description:</h1>
                <h1>{product?.description}</h1>
              </div>
              <div>
                <span className="mr-1 font-bold">Price:</span>
                <span>{product?.price} $</span>
              </div>
              <div>
                <span className="mr-1 font-bold">Category:</span>
                <span>{product?.category}</span>
              </div>
              <div className="absolute bottom-5 flex xl:bottom-12">
                <button
                  onClick={() => handleCart(product)}
                  className="mt-5 mr-3 flex cursor-pointer items-center gap-3 rounded-lg border-2 border-blue-500 bg-blue-500 px-5 py-2 text-sm font-medium text-white transition-all duration-300 hover:shadow-lg"
                >
                  <FaCartPlus className="text-xl" />
                  Add to cart{" "}
                  {cart.map((item) =>
                    item.id === Number(id) ? <span>( {item.qty} )</span> : "",
                  )}
                </button>
                <button
                  onClick={() => navigate(-1)}
                  className="mt-5 mr-3 flex cursor-pointer items-center gap-3 rounded-lg border border-blue-500 px-5 py-2 text-sm font-medium text-blue-500 transition-all duration-300 hover:bg-blue-500 hover:text-white hover:shadow-lg"
                >
                  <IoMdArrowRoundBack className="text-xl" />
                  Back to home
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default DetailsProduct;
