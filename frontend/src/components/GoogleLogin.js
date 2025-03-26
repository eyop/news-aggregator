const GoogleLogin = () => {
    const handleGoogleLogin = () => {
      window.location.href = "http://localhost:5000/api/auth/google";
    };
  
    return (
      <button onClick={handleGoogleLogin} className="bg-red-500 text-white p-2 rounded">
        Sign in with Google
      </button>
    );
  };
  
  export default GoogleLogin;
  