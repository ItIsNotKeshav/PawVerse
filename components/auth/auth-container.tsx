"use client";

import { useState } from "react";
import { Heart, Truck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { LoginForm } from "./login-form";
import { SignUpForm } from "./signup-form";

const containerVariants = {
  enter: { opacity: 0, x: -20 },
  center: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: 20 },
};

export function AuthContainer() {
  const [isLogin, setIsLogin] = useState(true);

  const toggleMode = () => {
    setIsLogin(!isLogin);
  };

  return (
    <div className="w-full max-w-md mx-auto ">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 mb-6">
          <div className="h-10 w-10 rounded-full gradient-teal flex items-center justify-center">
            <Heart className="h-5 w-5 text-white" />
          </div>
          <span className="text-2xl font-bold text-[#2B6670]">PawVerse</span>
        </div>
        <h1 className="text-3xl font-bold text-[#2B6670] mb-2">
          {isLogin === true ? "Welcome Back" : "Create Your Account"}
        </h1>
        <p className="text-[#7AD3D1]">
          {isLogin === true
            ? "Sign in to continue your journey with PawVerse"
            : "Join the community and start making a difference"}
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass-card rounded-2xl shadow-lg p-8"
      >
        <div className="w-full max-w-md mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={isLogin ? "login" : "signup"}
              initial="enter"
              animate="center"
              exit="exit"
              variants={containerVariants}
              transition={{ duration: 0.4 }}
            >
              {isLogin ? (
                <LoginForm onModeChangeAction={toggleMode} />
              ) : (
                <SignUpForm onModeChangeAction={toggleMode} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-6 text-center text-[#7AD3D1]">
          {isLogin === true ? (
            <p>
              Don't have an account?{" "}
              <div
                onClick={() => toggleMode()}
                className="text-[#F65075] hover:underline font-medium"
              >
                Sign up
              </div>
            </p>
          ) : (
            <p>
              Already have an account?{" "}
              <div
                onClick={() => toggleMode()}
                className="text-[#F65075] hover:underline font-medium"
              >
                Log in
              </div>
            </p>
          )}
        </div>
      </motion.div>
    </div>
  );
}
