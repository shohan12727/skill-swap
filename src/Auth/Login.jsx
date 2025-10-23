import React from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { Link } from "react-router";

const Login = () => {


    const handleLogin = e => {
        e.preventDefault();
       const email = e.target.email.value;
       const password = e.target.password.value;
       console.log(email, password);
       
    }



  return (
    <>
      <Navbar />
      <div className="hero bg-base-200 py-10">
        <div className="card w-full max-w-md mx-auto shadow-lg p-4">
          <h2 className="text-2xl font-bold  text-center">Login Now</h2>
          <div className="card-body">
            <form onSubmit={handleLogin}>
              <fieldset className="space-y-4">
                <div>
                  <label className="label mb-1">Email</label>
                  <input
                  name="email"
                    type="email"
                    className="input w-full"
                    placeholder="Email"
                  />
                </div>
                <div>
                  <label className="label mb-1">Password</label>
                  <input
                  name="password"
                    type="password"
                    className="input w-full"
                    placeholder="Password"
                  />
                </div>
                <div className="text-right">
                  <a className="link link-hover">Forgot password?</a>
                </div>
                <button type="submit" className="btn btn-neutral w-full">Login</button>
                <p></p>
              </fieldset>
              <p className="text-center font-bold">
                Dont’t Have An Account ?{" "}
                <Link to={`/register`} className="text-[#464098] underline">
                  Register
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Login;
