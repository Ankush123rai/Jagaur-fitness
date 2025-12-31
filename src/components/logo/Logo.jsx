import { Link } from "react-router-dom";
import logoWhite from "../../images/logo/logo.jpeg";

function Logo({ size = "w-full", type = "white" }) {
  return (
    <Link to="/" className="focus inline-block">
      <img
        src={`${type === "black" ? logoWhite : logoWhite}`}
        alt="jaguar logo"
        className={`h-auto ${size}`}
      />
    </Link>
  );
}

export default Logo;
