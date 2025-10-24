import React, { useState } from "react";
import logo from "../assets/logo.png";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa6";
import Container from "./Container";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const [shoeye, setShoeye] = useState(false);
  const [userinput, setUserinput] = useState("");
  const [usertaskErorr, setUsertaskErorr] = useState("");
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [submitError, setSubmitError] = useState("");

  const navigate = useNavigate();

  // Fixed credentials
  const CORRECT_EMAIL = "helpshihab99@gmail.com";
  const CORRECT_PASSWORD = "helpshihab@561540@";

  const emailhandleerorr = (e) => {
    setUserinput(e.target.value);
    if (e.target.value) {
      setUsertaskErorr("");
      setSubmitError("");
    }
  };

  const passhandleerorr = (e) => {
    setPassword(e.target.value);
    if (e.target.value) {
      setPasswordError("");
      setSubmitError("");
    }
  };

  const handlesubmit = () => {
    let valid = true;

    if (!userinput) {
      setUsertaskErorr("Please enter your email.");
      valid = false;
    }

    if (!password) {
      setPasswordError("Please enter your password.");
      valid = false;
    }

    if (!valid) return;

    // check fixed credentials
    if (userinput === CORRECT_EMAIL && password === CORRECT_PASSWORD) {
      navigate("/datasavepage"); // ✅ redirect if correct
    } else {
      setSubmitError("Invalid email or password.");
    }
  };

  return (
    <>
      <Container>
        <div className="w-[400px] h-[500px] mx-auto mt-[100px]">
          <div className="items-center">
            <img src={logo} alt="" className="w-[300px] h-[300px] mx-auto" />
          </div>
          <div className="space-y-5">
            <input
              onChange={emailhandleerorr}
              type="email"
              placeholder="Enter Your Email"
              className="border-[#14a852] border-2 w-full py-2 px-2 rounded-[5px] focus:outline-none"
            />
            <h6 className="text-red-500 mt-[-20px]">{usertaskErorr}</h6>

            <div className="relative w-full">
              <input
                onChange={passhandleerorr}
                type={shoeye ? "text" : "password"}
                placeholder="Enter Your Password"
                className="border-[#14a852] border-2 w-full py-2 px-2 rounded-[5px] focus:outline-none pr-10"
              />
              {shoeye ? (
                <FaEye
                  className="cursor-pointer text-2xl absolute right-3 top-1/2 -translate-y-1/2 text-gray-600"
                  onClick={() => setShoeye(!shoeye)}
                />
              ) : (
                <FaEyeSlash
                  className="cursor-pointer text-2xl absolute right-3 top-1/2 -translate-y-1/2 text-gray-600"
                  onClick={() => setShoeye(!shoeye)}
                />
              )}
            </div>
            <h6 className="text-red-500 mt-[-20px]">{passwordError}</h6>
            {submitError && <p className="text-red-500">{submitError}</p>}
          </div>

          <h5 className="text-[#090774] text-center py-5 text-[16px] font-medium">
            <a href="" className="hover:text-red-600">
              Forget password? <span className="font-bold">Reset</span>
            </a>
          </h5>

          <div className="flex justify-center mt-4">
            <button
              onClick={handlesubmit}
              className="relative cursor-pointer flex gap-1.5 py-2 font-medium px-8 items-center justify-center rounded-lg overflow-hidden bg-[#14a852] text-white shadow-2xl transition-all before:absolute before:h-0 before:w-0 before:rounded-full before:bg-orange-600 before:duration-500 before:ease-out hover:shadow-orange-600 hover:before:h-56 hover:before:w-56"
            >
              <span className="relative z-10">Login</span>
              <FaArrowRight className="relative z-10" />
            </button>
          </div>
        </div>
      </Container>
    </>
  );
};

export default LoginPage;
