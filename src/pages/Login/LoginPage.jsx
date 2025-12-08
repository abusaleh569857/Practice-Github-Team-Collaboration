import React from "react";

const LoginPage = () => {
  return (
    <div>
      <div className="w-[500px] bg-cyan-100 p-5 flex flex-col gap-2 border border-cyan-300 rounded-xl mx-auto my-5">
        <h1 className="text-center text-3xl font-bold mb-5">Login Page</h1>
        <label className="text-sm font-medium" htmlFor="">
          Username :{" "}
        </label>
        <input
          className="p-2 border-2 border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-lg"
          type="text"
          name="username"
          id="login-username"
          placeholder="Enter Your Username"
        />
        <label className="text-sm font-medium" htmlFor="">
          Password :{" "}
        </label>
        <input
          className="p-2 border-2 border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-lg"
          type="password"
          name="password"
          id="login-password"
          placeholder="Enter Your Password"
        />
        <button
          className="px-10 py-2 bg-cyan-500 hover:bg-cyan-600 rounded-lg text-lg font-medium mt-2"
          type="submit"
        >
          Login
        </button>
      </div>
    </div>
  );
};

export default LoginPage;
