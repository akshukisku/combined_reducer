import React, { useReducer, type ReactNode } from "react";
import AuthContext from "./CreateAuthContext";
import { authinitialstate, authreducer } from "../../reducer/auth.reducer";

const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [authdata, dispatchauthdata] = useReducer(
    authreducer,
    authinitialstate,
  );

  const registeruser = () => {
    return null;
  };

  const loginuser = () => {
    return null;
  };

  const logout = () => {};

  return (
    <AuthContext
      value={{
        authdata,
        registeruser,
        loginuser,
        logout,
      }}
    >
      {children}
    </AuthContext>
  );
};

export default AuthProvider;
