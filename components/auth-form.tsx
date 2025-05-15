"use client";

import type React from "react";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Heart, Mail, Lock, User, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { useForm } from "react-hook-form";

import { loginFormSchema, signUpFormSchema } from "@/schemas/auth";

interface AuthFormProps {
  type: "login" | "signup";
}

export function AuthForm({ type }: AuthFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const signup_form = useForm<z.infer<typeof signUpFormSchema>>({
    resolver: zodResolver(signUpFormSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  const login_form = useForm<z.infer<typeof loginFormSchema>>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate authentication
    setTimeout(() => {
      setIsLoading(false);
      router.push("/dashboard");
    }, 1500);
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="text-center mb-8">
        <Link href="/" className="inline-flex items-center gap-2 mb-6">
          <div className="h-10 w-10 rounded-full gradient-teal flex items-center justify-center">
            <Heart className="h-5 w-5 text-white" />
          </div>
          <span className="text-2xl font-bold text-[#2B6670]">PawVerse</span>
        </Link>
        <h1 className="text-3xl font-bold text-[#2B6670] mb-2">
          {type === "login" ? "Welcome Back" : "Create Your Account"}
        </h1>
        <p className="text-[#7AD3D1]">
          {type === "login"
            ? "Sign in to continue your journey with PawVerse"
            : "Join the community and start making a difference"}
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass-card rounded-2xl shadow-lg p-10"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          {type === "signup" && (
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <div className="relative">
                <User
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#7AD3D1]"
                  size={18}
                />
                <Input
                  id="name"
                  placeholder="Enter your name"
                  className="pl-10 border-[#A0DADC] focus:border-[#58B8B2] input-no-ring py-6"
                  required
                />
              </div>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <div className="relative">
              <Mail
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#7AD3D1]"
                size={18}
              />
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                className="pl-10 border-[#A0DADC] focus:border-[#58B8B2] input-no-ring py-6"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between">
              <Label htmlFor="password">Password</Label>
            </div>
            <div className="relative">
              <Lock
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#7AD3D1]"
                size={18}
              />
              <Input
                id="password"
                type="password"
                placeholder={
                  type === "login" ? "Enter your password" : "Create a password"
                }
                className="pl-10 border-[#A0DADC] focus:border-[#58B8B2] input-no-ring py-6"
                required
              />
            </div>
          </div>

          <Button
            type="submit"
            className="w-full bg-[#F65075] hover:bg-[#F65075]/90 text-white rounded-full py-3 h-auto"
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span className="ml-2">
                  {type === "login" ? "Logging in..." : "Creating account..."}
                </span>
              </div>
            ) : (
              <div className="flex items-center justify-center">
                <span>{type === "login" ? "Log In" : "Sign Up"}</span>
                <ArrowRight className="ml-2" size={18} />
              </div>
            )}
          </Button>
        </form>

        <div className="mt-6 text-center text-[#7AD3D1]">
          {type === "login" ? (
            <p>
              Don't have an account?{" "}
              <Link
                href="/signup"
                className="text-[#F65075] hover:underline font-medium"
              >
                Sign up
              </Link>
            </p>
          ) : (
            <p>
              Already have an account?{" "}
              <Link
                href="/login"
                className="text-[#F65075] hover:underline font-medium"
              >
                Log in
              </Link>
            </p>
          )}
        </div>
      </motion.div>
    </div>
  );
}
