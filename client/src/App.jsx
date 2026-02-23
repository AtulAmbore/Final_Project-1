import { Outlet } from "react-router";
import { Navbar } from "./components/Navbar";
import { useDispatch, useSelector } from "react-redux";
import { AuthPage } from "./pages/AuthPage";
import toast from "react-hot-toast";
import { verifyThunk } from "./redux/authThunks";
import { useEffect } from "react";
import { Loading } from "./components/Loading";

function App() {
  const { isLogin } = useSelector((state) => state.authKey.loginState);
  const { isLoading } = useSelector((state) => state.authKey.verifyState);

  const dispatch = useDispatch();

  const handleVerify = async () => {
    try {
      const result = await dispatch(verifyThunk()).unwrap();
      toast.success(result.msg);
    } catch (err) {
      console.log("err in app");
      console.log(err);
      toast.error(err.msg);
    }
  };

  useEffect(() => {
    handleVerify();
  }, []);

  return isLogin ? (
    isLoading ? (
      <Loading />
    ) : (
      <div className="w-full h-screen overflow-hidden">
        <Navbar />
        <div className="w-full h-full pt-15">
          <div className="w-full h-full overflow-y-auto">
            <Outlet />
          </div>
        </div>
      </div>
    )
  ) : isLoading ? (
    <Loading />
  ) : (
    <AuthPage />
  );
}

export default App;
