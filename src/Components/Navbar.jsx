import { Link, NavLink } from "react-router";
import logo from "../assets/logo.png";
import { AuthContext } from "../Context/AuthContext";
import { use } from "react";
import toast, { Toaster } from "react-hot-toast";
import userImg from "../assets/user.png";

const Navbar = () => {
  const { logOut, user } = use(AuthContext);

  const handleLogOut = () => {
    logOut()
      .then(() => {
        toast.success("Log out successfully");
      })
      .catch((error) => {
        toast.error(error);
      });
  };

  const links = (
    <>
      <li>
        <NavLink to="/" className="px-4 py-2">
          Home
        </NavLink>
      </li>
      <li>
        <NavLink to="/about" className="px-4 py-2 ">
          About
        </NavLink>
      </li>
     {
      user ?  <li>
        <NavLink to="/profile" className="px-4 py-2 ">
          Profile
        </NavLink>
      </li> : ""
     }
    </>
  );

  return (
    <div className="navbar bg-base-100 shadow-sm ">
      <div className="navbar-start">
        <Link to="/" className="font-bold text-xl flex items-center gap-2">
          <img
            src={logo}
            alt="SkillSwap Logo"
            className="w-10 h-10 object-contain"
          />
          SkillSwap
        </Link>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{links}</ul>
      </div>

      <div className="navbar-end">
        <div className="md:flex justify-center items-center gap-2 hidden">
          <div className="relative inline-block group">
            <img
              className="w-12 rounded-full"
              src={`${user ? user.photoURL : userImg}`}
              alt="User"
            />
            <div className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 px-2 py-1 text-sm text-white bg-black rounded opacity-0 group-hover:opacity-100 transition-opacity">
              {user ? user.displayName : "Guest"}
            </div>
          </div>

          {user ? (
            <button
              onClick={handleLogOut}
              className="btn bg-[#464098] text-white"
            >
              Log out
            </button>
          ) : (
            <Link to="/login" className="btn text-black">
              Login
            </Link>
          )}

          <Link to="/register" className="btn bg-[#464098] text-white text-md">
            Register
          </Link>
        </div>
        <div className="dropdown dropdown-left">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box mt-11 w-52 p-2 shadow animate__fadeInDown"
          >
            {links}
            {user ? (
              <button
                onClick={handleLogOut}
                className="btn bg-[#464098] text-white"
              >
                Log out
              </button>
            ) : (
              <Link to="/login" className="btn text-black">
                Login
              </Link>
            )}

            <Link
              to="/register"
              className="btn bg-[#464098] text-white text-md"
            >
              Register
            </Link>
          </ul>
        </div>
      </div>
      <Toaster position="top-right" reverseOrder={false} />
    </div>
  );
};

export default Navbar;
