
import React, { useContext, useState } from 'react';
import '@/app/output.css'
import { useRouter } from 'next/navigation';
import {
  FaUser,
  FaUserAlt,
  FaVenusMars,
  FaEnvelope,
  FaLock,
  FaPhoneAlt
} from 'react-icons/fa';
import { AuthContext } from '@/app/context/AuthContext';

const Signup = ({ setMode}) => {
  const { dispatch, signup } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    phone:'',
    gender: '',
    email: '',
    password: ''
  });

   async function handleSubmit() {
    const status = await signup(formData);
    if (status == 200)
      setMode("login")
  }

 const Router = useRouter();

  //  const handleSignupClick = (route) => {
  //  Router.push(route);
  // };
  
  return (
    <div className="min-h-screen bg-gradient-to-r from-yellow-100 via-orange-100 to-yellow-200 flex items-center justify-center p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8 space-y-6"
      >
        <h2 className="text-3xl font-bold text-center text-yellow-600">Create Account</h2>

        {/* Name */}
        <div className="flex items-center border-b-2 border-yellow-300 py-2">
          <FaUser className="text-yellow-500 mr-3" />
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            className="w-full outline-none bg-transparent"
            onChange={(e) => {
            setFormData((prev) => ({ ...prev, name: e.target.value }));
          }} 
            required
          />
        </div>

        {/* Username */}
        <div className="flex items-center border-b-2 border-yellow-300 py-2">
          <FaUserAlt className="text-yellow-500 mr-3" />
          <input
            type="text"
            name="username"
            placeholder="Username"
            className="w-full outline-none bg-transparent"
             onChange={(e) => {
            setFormData((prev) => ({ ...prev, username: e.target.value }));
          }} 
            required
          />
        </div>

        <div className="flex items-center border-b-2 border-yellow-300 py-2">
          <FaPhoneAlt className="text-yellow-500 mr-3" />
          <input
            type="number"
            name="phone"
            placeholder="Mobile Number"
            className="w-full outline-none bg-transparent"
             onChange={(e) => {
            setFormData((prev) => ({ ...prev, phone: e.target.value }));
          }} 
            required
          />
        </div>

        {/* Gender */}
        <div className="flex items-center border-b-2 border-yellow-300 py-2">
          <FaVenusMars className="text-yellow-500 mr-3" />
          <select
            name="gender"
            className="w-full outline-none bg-transparent"
             onChange={(e) => {
            setFormData((prev) => ({ ...prev, gender: e.target.value }));
          }} 
            required
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {/* Email */}
        <div className="flex items-center border-b-2 border-yellow-300 py-2">
          <FaEnvelope className="text-yellow-500 mr-3" />
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="w-full outline-none bg-transparent"
             onChange={(e) => {
            setFormData((prev) => ({ ...prev, email: e.target.value }));
          }} 
            required
          />
        </div>

        {/* Password */}
        <div className="flex items-center border-b-2 border-yellow-300 py-2">
          <FaLock className="text-yellow-500 mr-3" />
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="w-full outline-none bg-transparent"
             onChange={(e) => {
            setFormData((prev) => ({ ...prev, password: e.target.value }));
          }} 
            required
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          onClick={handleSubmit}
          className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2 rounded-xl transition duration-300"
        >
          Sign Up
        </button>
         <div>
      <p>
        Already have an account?{' '}
        <a
          href="../pages/LoginPage/"
          
          className="text-yellow-600 hover:underline font-semibold"
        >
          Login
        </a>
      </p>
    </div>
      </form>
    </div>
  );
};

export default Signup;
