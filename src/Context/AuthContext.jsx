import React from 'react'
import {createContext, useState, useContext} from 'react'

const AuthContext = createContext()

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(
    localStorage.getItem("currentUserEmail")
      ? { email: localStorage.getItem("currentUserEmail") }
      : null
  );
   function logout() {
    localStorage.removeItem("currentUserEmail");
    setUser(null);
  }
  return (
    <AuthContext.Provider value={{ user, setUser, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
export const useAuth = () => {
  return useContext(AuthContext);
}

export { AuthProvider };
export default AuthContext