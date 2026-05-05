
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Style/LoginPage.css";

 function LoginPage() {
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    username: "",
    password: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (loginData.username === "admin" && loginData.password === "1234") {
      // 👉 redirect to cards page
      navigate("/cards");
    } else {
      alert("Invalid login");
    }
  };

  return (
    <div className="container">
      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          placeholder="Username"
          onChange={(e) =>
            setLoginData({ ...loginData, username: e.target.value }) }
          className="input"
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) =>
            setLoginData({ ...loginData, password: e.target.value })
          }
          className="input"
        />

        <button type="submit" className="button">
          Login
        </button>
      </form>
    </div>
  );
}


export default LoginPage