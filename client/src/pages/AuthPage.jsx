import { useRef, useState } from "react";
import { toast } from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { loginThunk, signupThunk } from "../redux/authThunks";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";

export function AuthPage() {
  const [formState, setFormState] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const { isLoading: loginLoading } = useSelector(
    (state) => state.authKey.loginState
  );
  const { isLoading: signupLoading } = useSelector(
    (state) => state.authKey.signupState
  );
  const signupRef = useRef(false);
  const loginRef = useRef(false);
  const dispatch = useDispatch();
  const { isLogin } = useSelector((state) => state.authKey.loginState);
  const handleLogin = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData.entries());
    const { email, password } = data;
    if (!email) {
      toast.error("Email is required");
      return;
    }
    if (!password) {
      toast.error("Password is required");
      return;
    }
    try {
      const result = await dispatch(loginThunk({ email, password })).unwrap();
      toast.success(result.msg);
      console.log(data);
      event.target.reset();
    } catch (err) {
      console.log(err);
      toast.error(err.msg);
    }
  };
  const handleSignup = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData.entries());
    const { name, email, password } = data;
    if (!name) {
      toast.error("Name is required");
      return;
    }
    if (!email) {
      toast.error("Email is required");
      return;
    }
    if (!password) {
      toast.error("Password is required");
      return;
    }
    try {
      const result = await dispatch(
        signupThunk({ name, email, password })
      ).unwrap();
      toast.success(result.msg);
      console.log(data);
      event.target.reset();
    } catch (err) {
      toast.error(err.msg);
    }
  };
  return (
    <div className="w-full h-screen flex flex-col justify-center items-center">
      <h1 className="font-bold text-2xl mb-4">Auth Page</h1>
      {formState ? (
        <form
          ref={loginRef}
          onSubmit={handleLogin}
          className="bg-gray-900 text-white p-10 flex flex-col gap-5 justify-between items-center rounded-sm"
        >
          <div className="flex justify-between items-center w-full gap-10">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              name="email"
              id="email"
              placeholder="Enter your email"
              className="border p-2 rounded-sm"
            />
          </div>
          <div className="flex justify-between items-center w-full gap-10 relative">
            <label htmlFor="password">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              id="password"
              placeholder="Enter your password"
              className="border p-2 rounded-sm text-white"
            />
            {showPassword ? (
              <span
                onClick={() => setShowPassword(false)}
                className="absolute right-3 cursor-pointer"
              >
                <FaEye className="size-5 text-red-400" />
              </span>
            ) : (
              <span
                onClick={() => setShowPassword(true)}
                className="absolute right-3 cursor-pointer"
              >
                <FaEyeSlash className="size-5 text-green-400" />
              </span>
            )}
          </div>
          {/* <button
            type="submit"
            className="border-2 w-full py-2 rounded-lg font-bold mt-2 bg-white text-gray-900 hover:text-white hover:bg-gray-900 cursor-pointer"
          >
            LOGIN
          </button> */}
          <button
            type="submit"
            disabled={loginLoading}
            className="relative overflow-hidden bg-red-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-red-700 transition cursor-pointer"
          >
            {loginLoading && (
              <span className="absolute inset-0 bg-red-400 opacity-70 animate-[progress_1.2s_ease-in-out_infinite]" />
            )}
            <span className="relative z-10">
              {loginLoading ? "Loading..." : "LOGIN"}
            </span>
          </button>
          <p>
            Don't have an account ?{" "}
            <span
              onClick={() => {
                loginRef.current?.reset();
                setFormState(false);
                setShowPassword(false);
              }}
              className="text-blue-400 cursor-pointer hover:text-blue-600"
            >
              Signup
            </span>
          </p>
        </form>
      ) : (
        <form
          ref={signupRef}
          onSubmit={handleSignup}
          className="bg-gray-900 text-white p-10 flex flex-col gap-5 justify-between items-center rounded-sm"
        >
          <div className="flex justify-between items-center w-full gap-10">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              name="name"
              id="name"
              placeholder="Enter your name"
              className="border p-2 rounded-sm"
            />
          </div>
          <div className="flex justify-between items-center w-full gap-10">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              name="email"
              id="email"
              placeholder="Enter your email"
              className="border p-2 rounded-sm"
            />
          </div>
          <div className="flex justify-between items-center w-full gap-10 relative">
            <label htmlFor="password">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              id="password"
              placeholder="Enter your password"
              className="border p-2 rounded-sm"
            />{" "}
            {showPassword ? (
              <span
                onClick={() => setShowPassword(false)}
                className="absolute right-3 cursor-pointer"
              >
                <FaEye className="size-5 text-red-400" />
              </span>
            ) : (
              <span
                onClick={() => setShowPassword(true)}
                className="absolute right-3 cursor-pointer"
              >
                <FaEyeSlash className="size-5 text-green-400" />
              </span>
            )}
          </div>
          <button
            type="submit"
            disabled={signupLoading}
            className="relative overflow-hidden bg-green-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-green-700 transition cursor-pointer"
          >
            {signupLoading && (
              <span className="absolute inset-0 bg-red-400 opacity-70 animate-[progress_1.2s_ease-in-out_infinite]" />
            )}
            <span className="relative z-10">
              {signupLoading ? "Loading..." : "SIGNUP"}
            </span>
          </button>
          <p>
            Already have an account ?{" "}
            <span
              onClick={() => {
                signupRef.current?.reset();
                setFormState(true);
                setShowPassword(false);
              }}
              className="text-blue-400 cursor-pointer hover:text-blue-600"
            >
              Login
            </span>
          </p>
        </form>
      )}
    </div>
  );
}
