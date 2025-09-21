import React, { useContext, useState } from "react";
import { Account } from "../../context/Context";
import { data } from "react-router-dom";

function SignUp() {
  
 const {HandleFormData,register,handleSubmit,formData} = useContext(Account)

 console.log(formData);
 

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">Create Account</h2>
        <form onSubmit={handleSubmit(HandleFormData)} className="space-y-4">
          <input
            type="text"
            {...register('username')}
            placeholder="Full Name"
            required={true}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="email"
            {...register('email')}
            placeholder="Email Address"
            required={true}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="password"
            {...register('password')}
            placeholder="Password"
            required={true}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition "
          >
            Sign Up
          </button>
        </form>

        <p className="text-sm text-center text-gray-600 mt-4">
          Already have an account?{" "}
          <a href="/sign-in" className="text-blue-600 hover:underline">
            Sign in
          </a>
        </p>
      </div>
    </div>
  );
}

export default SignUp;
