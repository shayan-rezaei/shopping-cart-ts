import { Link } from "react-router-dom";
import { MdOutlineShoppingCart } from "react-icons/md";

import useCartStore from "../stores/useCartStore";

const Header = () => {
  const cart = useCartStore((state) => state.cart);

  return (
    <div className="sticky top-3 z-10 container mx-auto mt-3 flex items-center justify-between rounded-xl bg-gray-200 p-5 font-bold shadow-xl">
      <Link to="/" className="cursor-pointer text-xl">
        Store
      </Link>
      <Link to="/cart" className="relative cursor-pointer">
        <MdOutlineShoppingCart className="text-2xl" />
        <span
          className={`${
            cart.length > 0
              ? "absolute -top-3 -right-3 flex h-5 w-5 items-center justify-center rounded-full bg-blue-500 text-xs text-white"
              : ""
          }`}
        >
          {cart.length > 0 && cart.length}
        </span>
      </Link>
    </div>
  );
};

export default Header;
