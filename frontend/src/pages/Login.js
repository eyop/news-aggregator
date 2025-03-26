import GoogleLogin from "../components/GoogleLogin";

const Login = () => {
  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-gray-100 rounded">
      <h2 className="text-2xl font-bold mb-4">Login</h2>
      <GoogleLogin />
    </div>
  );
};

export default Login;
