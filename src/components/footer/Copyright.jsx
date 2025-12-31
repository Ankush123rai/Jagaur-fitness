import { Link } from "react-router-dom";

function Copyright() {
  return (
    <div className="font-medium text-gray-300">
      <p className=" ">
        Privacy Policy | &copy; <span>{new Date().getFullYear()}</span> Jaguar Fitness
      </p>
      <p>
        Designed by{" "}
        <Link
          to="https://www.linkedin.com/in/ankush-rai-7733871b5/"
          target="_blank"
          className="focus text-[#f2b022]"
        >
          Ankush Rai
        </Link>
      </p>
    </div>
  );
}

export default Copyright;
