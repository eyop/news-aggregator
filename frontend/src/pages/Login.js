import GoogleLogin from "../components/GoogleLogin";
import { useEffect } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Login = () => {
  useEffect(() => {
    // Example: show toast on mount (replace with actual login logic)
    // toast.success("Welcome! Please login.");
  }, []);

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-gray-100 rounded">
      <h2 className="text-2xl font-bold mb-4">Login</h2>
      <GoogleLogin />
      <ToastContainer position="top-center" />
    </div>
  );
};

export default Login;
