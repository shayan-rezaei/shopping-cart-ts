import { FaPlus, FaMinus } from "react-icons/fa6";
import { BsTrash } from "react-icons/bs";
import toast, { Toaster } from "react-hot-toast";
import { Link } from "react-router-dom";
import { IoMdArrowRoundBack } from "react-icons/io";

import Header from "../components/Header";
import useCartStore from "../stores/useCartStore";

const Cart = () => {
  const { cart, addToCart, updateQuantity, removeFromCart, clearCart } =
    useCartStore();

  const handleRemoveFromCart = (item: number) => {
    removeFromCart(item);
    toast.success("Product successfully removed from cart.");
  };

  const handleClearCart = () => {
    clearCart();
    toast.success("Products successfully removed from cart.");
  };

  return (
    <div>
      <Toaster position="top-center" reverseOrder={false} />
      <Header />
      <div className="container mx-auto mt-16 mb-28 text-xl">
        <h1 className="ml-5 font-bold">Cart</h1>
        <div className="mt-10 flex">
          <div className="w-full rounded-lg p-4 shadow-xl">
            {cart.length === 0 ? (
              <>
                <p className="ml-1 text-gray-500">The cart is empty!</p>
              </>
            ) : (
              cart?.map((item) => (
                <div
                  key={item.id}
                  className="mb-4 flex items-center gap-x-10 border-b border-gray-200 p-2"
                >
                  <div>
                    <img
                      src={item.image}
                      alt={item.title}
                      className="transition-all duration-300 hover:scale-125 sm:w-16"
                    />
                  </div>
                  <div>
                    <div className="flex items-center">
                      <h1 className="mr-3 font-semibold">
                        <Link to={`/${item.id}`}>{item.title}</Link>
                      </h1>
                      <button
                        onClick={() => handleRemoveFromCart(item.id)}
                        className="cursor-pointer rounded-lg border border-red-500 p-2 text-lg text-red-500 transition-all duration-300 hover:bg-red-500 hover:text-white hover:shadow-xl"
                      >
                        <BsTrash />
                      </button>
                    </div>
                    <div className="mt-2 flex items-center space-x-5">
                      <button
                        onClick={() => addToCart(item)}
                        className="cursor-pointer rounded-lg border border-blue-500 p-2 text-lg text-blue-500 transition-all duration-300 hover:bg-blue-500 hover:text-white hover:shadow-xl"
                      >
                        <FaPlus />
                      </button>
                      <span className="w-6 text-center">{item.qty}</span>
                      <button
                        onClick={() =>
                          item.qty! > 1
                            ? updateQuantity(item.id, item.qty! - 1)
                            : ""
                        }
                        className={`${item.qty! > 1 ? "cursor-pointer rounded-lg border border-blue-500 p-2 text-lg text-blue-500 transition-all duration-300 hover:bg-blue-500 hover:text-white hover:shadow-xl" : "cursor-pointer rounded-lg border border-gray-300 p-2 text-lg text-gray-300 transition-all duration-300 hover:shadow-xl"}`}
                      >
                        <FaMinus />
                      </button>
                    </div>
                    <h1 className="mt-1">{item.price * item.qty!} $</h1>
                  </div>
                </div>
              ))
            )}
            {cart.length !== 0 && (
              <div className="flex items-baseline justify-between">
                <h1 className="ml-1">
                  Total price:{" "}
                  {cart
                    .reduce((sum, item) => sum + item.price * item.qty!, 0)
                    .toFixed(2)}{" "}
                  $
                </h1>
                <button
                  onClick={() => handleClearCart()}
                  className="relative -bottom-14 cursor-pointer rounded-lg bg-red-500 px-5 py-1.5 text-lg text-white transition-all duration-300 hover:shadow-xl"
                >
                  Clear cart
                </button>
              </div>
            )}
            <Link
              to="/"
              className="mt-5 mr-3 flex w-44 cursor-pointer items-center gap-3 rounded-lg border border-blue-500 px-5 py-2 text-sm font-medium text-blue-500 transition-all duration-300 hover:bg-blue-500 hover:text-white hover:shadow-lg"
            >
              <IoMdArrowRoundBack className="text-xl" />
              Back to home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
