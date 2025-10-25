import { Link } from "react-router-dom";

import { FaHeart } from "react-icons/fa6";
import { IoCodeSharp } from "react-icons/io5";
import { IoCodeSlash } from "react-icons/io5";

const Footer = () => {
  return (
    <div className="container mx-auto rounded-t-xl bg-gray-200 p-5 text-center shadow-xl">
      Made with <FaHeart className="inline" /> by{" "}
      <Link to="https://github.com/shayanrezaei1379">
        <IoCodeSharp className="inline" />
        Shayan Rezaei
        <IoCodeSlash className="inline" />
      </Link>
    </div>
  );
};

export default Footer;
