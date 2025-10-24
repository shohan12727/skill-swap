import { use, useState, useEffect } from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import { Link, useNavigate, useLocation } from "react-router";
import { AuthContext } from "../Context/AuthContext";
import toast, { Toaster } from "react-hot-toast";

const PasswordReset = () => {
  const { passwordRest } = use(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (location.state?.email) {
      setEmail(location.state.email);
    }
  }, [location.state]);

  const handlePasswordReset = (e) => {
    e.preventDefault();
    const emailValue = e.target.email.value;

    if (!emailValue) {
      toast.error("Please enter your email address");
      return;
    }

    passwordRest(emailValue)
      .then(() => {
        toast.success("Password reset email sent! Check your inbox.");
        setTimeout(() => {
          window.open("https://mail.google.com");
          navigate("/login");
        }, 400);
      })
      .catch((error) => {
        const errorMessage = error.message;
        toast.error(errorMessage);
      });
  };

  return (
    <>
      <div className="hero bg-base-200  md:py-16">
        <div className="card w-full max-w-md mx-auto shadow-lg p-2">
          <h2 className="text-2xl font-bold text-center">Reset Password</h2>
          <div className="card-body">
            <form onSubmit={handlePasswordReset}>
              <fieldset className="space-y-4">
                <div>
                  <label className="label mb-1">Email</label>
                  <input
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="input w-full"
                    placeholder="Enter your email"
                    required
                  />
                </div>
                <button type="submit" className="btn btn-neutral w-full">
                  Send Reset Link
                </button>
              </fieldset>
            </form>

            <div className="text-center mt-4">
              <Link to="/login" className="text-sm">
                Back to Login
              </Link>
            </div>
          </div>
        </div>
        <Toaster position="top-right" reverseOrder={false} />
      </div>
    </>
  );
};

export default PasswordReset;
