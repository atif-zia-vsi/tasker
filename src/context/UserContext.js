import React, { createContext, useState, useEffect } from "react";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [username, setUsername] = useState("Zia");

  useEffect(() => {
    const storedName = localStorage.getItem("zia_username");
    if (storedName) {
      setUsername(storedName);
    }
  }, []);

  const updateUsername = (name) => {
    setUsername(name);
    localStorage.setItem("zia_username", name);
  };

  return (
    <UserContext.Provider value={{ username, updateUsername }}>
      {children}
    </UserContext.Provider>
  );
};
