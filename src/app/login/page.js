"use client";
import { useState } from "react";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true); // Toggle between Login and Signup
  const [error, setError] = useState("");
  const router = useRouter();

  const handleAuth = async (e) => {
    e.preventDefault();
    setError("");
    
    

    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
        alert("Account created! Welcome to the club.");
      }
      router.push("/members"); // Redirect to Protected Area
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-8 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700">
      <h1 className="text-3xl font-bold text-[var(--jemima-green)] text-center mb-2">
        {isLogin ? "Member Login" : "Join Newsletter"}
      </h1>
      <p className="text-center text-gray-500 mb-6">
        {isLogin ? "Access your exclusive vouchers" : "Sign up for updates and free tickets"}
      </p>
      
      {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4">{error}</div>}
      
      <form onSubmit={handleAuth} className="flex flex-col space-y-4">
        <div>
            <label className="block text-sm font-bold mb-1">Email</label>
            <input 
            type="email" 
            className="w-full p-3 border rounded focus:ring-2 focus:ring-green-500 outline-none dark:bg-gray-700"
            value={email} onChange={(e) => setEmail(e.target.value)} required 
            />
        </div>
        <div>
            <label className="block text-sm font-bold mb-1">Password</label>
            <input 
            type="password" 
            className="w-full p-3 border rounded focus:ring-2 focus:ring-green-500 outline-none dark:bg-gray-700"
            value={password} onChange={(e) => setPassword(e.target.value)} required 
            />
        </div>
        <button type="submit" className="btn-primary w-full py-3 text-lg mt-2">
          {isLogin ? "Login" : "Sign Up Free"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm">
        {isLogin ? "New to Jemima Rescue?" : "Already a member?"} 
        <button 
          onClick={() => setIsLogin(!isLogin)} 
          className="text-[var(--jemima-accent)] font-bold ml-2 hover:underline"
        >
          {isLogin ? "Create Account" : "Login Here"}
        </button>
      </p>
    </div>
  );
}