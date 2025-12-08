import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import LoginPage from "./pages/Login/LoginPage";
import Register from "./pages/Register/Register";
import Counter from "./pages/component/counter";

function App() {
  return (
    <>
      <h1 className="bg-cyan-300 text-center text-2xl">
        Welcome to the React Project
      </h1>
      <LoginPage></LoginPage>
      <Register></Register>
      <Counter></Counter>
    </>
  );
}

export default App;
