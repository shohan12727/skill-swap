import React, { useRef } from "react";
import toast, { Toaster } from "react-hot-toast";

const SkillDetailsForm = () => {
  const formRef = useRef();
  console.log(formRef);

  const handleBookSeason = (e) => {
    e.preventDefault();
    toast.success("Submitted Successfully");
    formRef.current.reset();
  };
  return (
    <div className="hero bg-base-200 py-8">
      <div className="card w-full max-w-md mx-auto shadow-lg p-2">
        <h2 className="text-2xl font-bold text-center">Book Session Form</h2>
        <div className="card-body">
          <form ref={formRef} onSubmit={handleBookSeason}>
            <fieldset className="space-y-4">
              <div>
                <label className="label mb-1">Email</label>
                <input
                  name="email"
                  type="email"
                  className="input w-full"
                  placeholder="Email"
                  required
                />
              </div>
              <div>
                <label className="label mb-1">Password</label>
                <input
                  name="password"
                  type="password"
                  className="input w-full"
                  placeholder="Password"
                  required
                />
              </div>

              <button type="submit" className="btn btn-neutral w-full">
                Submit
              </button>
            </fieldset>
          </form>
        </div>
      </div>
      <Toaster position="top-right" reverseOrder={false} />
    </div>
  );
};

export default SkillDetailsForm;
