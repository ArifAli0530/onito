
import React, { useContext, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import '@/app/output.css'
import { AuthContext } from '@/app/context/AuthContext.js';


const Login = ({}) => {
      const { login ,dispatch} = useContext(AuthContext);
    const [loginData, setLoginData] = useState({ email: "", password: "" });
    const Router = useRouter();

    async function handleSubmit(event) {
       event.preventDefault();
    try {
      const data = await login(loginData);
      console.log(data);
      
      dispatch(
        {
        type: "SIGN_IN",
        payload: data,
      });
      Router.push("/pages/Dashboard");
    } catch (error) {
      console.error(error);
      alert(error.message || "Login failed");
    }

    }
  
  const handleSignupClick = (route) => {
    Router.push(route);
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md p-8 bg-white/80 backdrop-blur-md shadow-2xl rounded-2xl border border-white/30"
      >
        <h1 className="text-4xl font-bold text-center mb-6 bg-gradient-to-l from-white via-yellow-400 to-blue-600 text-transparent bg-clip-text drop-shadow-lg">
          Login Form
        </h1>

        <div className="mb-5">
          <label htmlFor="email" className="block text-gray-800 font-semibold mb-1">
            Email Address
          </label>
          <input
            type="email"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            aria-describedby="emailHelp"
            onChange={(e) =>
                            setLoginData((prev) => ({ ...prev, email: e.target.value }))
                        }
          />
          <small id="emailHelp" className="text-gray-600 text-sm mt-1 block">
            We'll never share your email with anyone else.
          </small>
        </div>

        <div className="mb-5">
          <label htmlFor="password" className="block text-gray-800 font-semibold mb-1">
            Password
          </label>
          <input
            type="password"
            onChange={(e) =>
                            setLoginData((prev) => ({ ...prev, password: e.target.value }))
                        }
            className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-indigo-600 hover:to-blue-600 text-white font-semibold py-2.5 px-4 rounded-lg shadow-lg transform hover:scale-105 transition duration-300"
        >
          Submit
        </button>
     <div>
      <p>
        Don't have an account?{' '}
        <Link
          href="../pages/SignupPage/"
          onClick={(route)=>{
            handleSignupClick(route)
          }}
          className="text-yellow-600 hover:underline font-semibold"
        >
          Signup
        </Link>
      </p>
    </div>
      </form>
    </div>
  );
};

export default Login;

