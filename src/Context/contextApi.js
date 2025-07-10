"use client";
import React, {  useState, useEffect, createContext } from 'react';
import axios from 'axios';

export const AppContext = createContext();

export const ContextProvider = ({ children }) => {
  const [cars, setCars] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const[User, setUsers] = useState();

  // Fetch all cars
  const fetchCars = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/cars', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCars(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      setCars([]);
    }
    setLoading(false);
  };

  const createCar = async (carData) => {
    const token = localStorage.getItem('token');
    const res = await axios.post('http://localhost:5000/api/cars', carData, {
      headers: { Authorization: `Bearer ${token}` }
    });
    fetchCars();
    return res.data;
  };

  
  const updateCar = async (id, carData) => {
    const token = localStorage.getItem('token');
    const res = await axios.put(`http://localhost:5000/api/cars/${id}`, carData, {
      headers: { Authorization: `Bearer ${token}` }
    });
    fetchCars();
    return res.data;
  };

  // Delete a car
  const deleteCar = async (id) => {
    const token = localStorage.getItem('token');
    await axios.delete(`http://localhost:5000/api/cars/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    fetchCars();
  };

  // Auth: login
  const login = async (email, password) => {
    if (!email || !password) {
        throw new Error('Email and password are required');
    }
    const res = await axios.post('http://localhost:5000/api/auth/login', { email, password });
    console.log("res", res);
    localStorage.setItem('token', res.data.token);
      setUsers(res.data.user);

    return res.data;
  };

  // Auth: signup
  const signup = async (username, password, role = 'admin') => {
    const res = await axios.post('http://localhost:5000/api/auth/signup', { username, password, role });
    return res.data;
  };

  // Auth: logout
  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  // Optionally, fetch user info on mount if token exists
  useEffect(() => {
    if (localStorage.getItem('token')) {
      // You can add a /me endpoint in backend to fetch user info if needed
      setUser({}); // Placeholder
    }
  }, []);

  return (
    <AppContext.Provider
      value={{
        cars,
        user,
        loading,
        fetchCars,
        createCar,
        updateCar,
        deleteCar,
        login,
        signup,
        logout,
        setUser,
        User,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};