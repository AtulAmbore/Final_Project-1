import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { NavLink } from "react-router";
import { logoutThunk } from "../redux/authThunks";

export function Navbar() {
  const dispatch = useDispatch();
  const { isLoading: loginLoading } = useSelector(
    (state) => state.authKey.loginState
  );
  const handleLogout = async () => {
    try {
      const result = await dispatch(logoutThunk()).unwrap();
      toast.success(result.msg);
    } catch (err) {
      toast.error(err.msg);
    }
  };

  return (
    <div className="bg-gray-900 text-white flex w-full justify-around py-3 font-bold items-center fixed">
      <div className="w-8/10 flex justify-around">
        <NavLink
          className={({ isActive }) => (isActive ? "border-b-2" : "none")}
          to="/"
        >
          Home
        </NavLink>
        <NavLink
          className={({ isActive }) => (isActive ? "border-b-2" : "none")}
          to="/form"
        >
          Form
        </NavLink>
      </div>

      <button
        onClick={handleLogout}
        disabled={loginLoading}
        className="relative overflow-hidden bg-red-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-red-700 transition cursor-pointer"
      >
        {loginLoading && (
          <span className="absolute inset-0 bg-red-400 opacity-70 animate-[progress_1.2s_ease-in-out_infinite]" />
        )}
        <span className="relative z-10">
          {loginLoading ? "Loading..." : "LOGOUT"}
        </span>
      </button>
    </div>
  );
}
