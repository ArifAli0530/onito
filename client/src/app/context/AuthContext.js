"use client"

import { API } from "@/app/utils/util";

const { createContext, useReducer } = require("react")

let authData = {};

if (typeof window !== "undefined") {
  // Check if localStorage item exists and is not null
  const storedData = localStorage.getItem("socialOnito")
  if (storedData) {
    try {
      // Attempt to parse JSON data from localStorage
      authData = JSON.parse(storedData);
    } catch (error) {
      console.log("Error parsing JSON from localStorage:", error);
      authData = {
        token: "",
        userId: "",
        msg:""
      };
    }
  } else {
    // If no item found in localStorage, initialize authData
    authData = {
      token: "",
      userId: "",
      msg:""
    };
  }
} 

async function login(body) {
  try {
    const res = await API.post("/auth/signin", body);
    console.log(res);
    return res.data;
  } catch (error) {
    console.error(error);
    throw error; // Let your component catch this
  }
}

async function signup(body) {
  try {
    const res = await API.post("/auth/signup", body);
    return res?.status;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

export const AuthContext = createContext();

function reducer(state, action) {
  console.log("kk");
  
  switch (action.type) {
    case "SIGN_IN": {
      console.log(action.payload);
      
      const { token, userId,msg } = action.payload;

      const loginState = {
        token,
        userId,
        msg,
      };
      localStorage.setItem("socialOnito", JSON.stringify(loginState));
      return loginState;
    }

    case "SIGN_OUT": {
      const signOut = {
        token: "",
        userId: "",
        msg:""
      };
      localStorage.setItem("socialOnito", JSON.stringify(signOut));
      return signOut;
    }

    default:
      return state;
  }
}

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, authData);
  return (
    <AuthContext.Provider value={{ authData: state, dispatch, signup, login }}>
      {children}
    </AuthContext.Provider>
  )
}


