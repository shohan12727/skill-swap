import React, { useState } from "react";
import { AuthContext } from "./AuthContext";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { app } from "../Firebase/firebase.config";

const auth = getAuth(app);
const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);



  const createUser = (email, password) => {
    // setLoading
    return createUserWithEmailAndPassword(auth, email , password);
  }

  const logIn = (email, password) => {
    // setloading true
    return signInWithEmailAndPassword(auth, email, password);
  }









  const authInfo = {
    createUser,
    logIn,
    user,
    setUser,
  };

  return <AuthContext value={authInfo}>{children}</AuthContext>;
};

export default AuthProvider;
