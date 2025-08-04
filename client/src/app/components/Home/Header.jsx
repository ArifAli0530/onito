
import React, { useContext } from "react";
import styles from './Header.module.css';
import { useRouter } from 'next/navigation';
import { AuthContext } from "@/app/context/AuthContext";
import { FaUser } from "react-icons/fa";
import '@/app/output.css'

const Header = () => {
  const { authData, dispatch } = useContext(AuthContext);
  const router = useRouter();

  function signOut() {
    dispatch({ type: "SIGN_OUT" });
    router.push("/pages/Homepage/");
  }

  function signIn() {
    router.push("/pages/LoginPage/");
  }

  return (
    <header className="bg-[#5CAFE8] text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <h1 className="text-4xl font-bold bg-gradient-to-r from-white via-yellow-400 to-blue-600 text-transparent bg-clip-text">
          Onito
        </h1>


        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-4 text-sm font-medium">
          {authData.token && authData.username && (
            <div className={styles.userInfo}>
              <FaUser/>
              <span>@{authData.username}</span>
            </div>
          )}

          {
            authData?.token === "" ? (
              <button
                onClick={signIn}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold p-3 rounded-lg shadow-md transition"
              >
                Log In
              </button>
            ) : (
              <button
                onClick={signOut}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold p-3 rounded-lg shadow-md transition"
              >
                Log Out
              </button>
            )
          }
          {/* Login Button */}
          {/* <Link
            href="/pages/LoginPage/"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold p-3 rounded-lg shadow-md transition"
          >
            Login
          </Link> */}
        </nav>
      </div>


    </header>
  );
};

export default Header;
