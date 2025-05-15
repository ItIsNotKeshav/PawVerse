"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useUserStore } from "@/store/userStore";
import { supabase } from "@/lib/supabseclient";
import bcrypt from "bcryptjs";
import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { loginFormSchema } from "@/schemas/auth";

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5 },
  },
};

export function LoginForm({
  onModeChangeAction,
}: {
  onModeChangeAction: () => void;
}) {
  const router = useRouter();
  const { isAuthenticated, setAuthenticated, setEmail, hydrated } =
    useUserStore();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof loginFormSchema>>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: z.infer<typeof loginFormSchema>) {
    setIsLoading(true);

    try {
      const { data: user, error } = await supabase
        .from("users")
        .select("*")
        .eq("email", values.email)
        .single();

      if (!user || error) {
        toast("Invalid email or password", {
          style: {
            color: "red",
          },
        });
        return;
      }

      const isPasswordCorrect = await bcrypt.compare(
        values.password,
        user.password,
      );

      if (!isPasswordCorrect) {
        toast("Invalid password", {
          style: {
            color: "red",
          },
        });
        return;
      }

      setAuthenticated(true);
      setEmail(values.email);
      toast("Login Succesfull", {
        style: {
          color: "green",
        },
      });
      router.push("/dashboard");
    } catch (err) {
      console.error("Login error:", err);
      toast.error("Something went wrong during login");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    if (hydrated && isAuthenticated) {
      router.push("/dashboard");
    }
  }, [hydrated, isAuthenticated]);

  if (!hydrated) return null;

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        <motion.div variants={itemVariants}>
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-[#2B6670]">Email</FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    placeholder="john@example.com"
                    className="rounded-lg border-[#7AD3D1]/30 focus:border-[#7AD3D1] focus:ring-[#7AD3D1]/30"
                    {...field}
                  />
                </FormControl>
                <FormMessage className="text-[#F65075]" />
              </FormItem>
            )}
          />
        </motion.div>

        <motion.div variants={itemVariants}>
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-[#2B6670]">Password</FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    placeholder="••••••••"
                    className="rounded-lg border-[#7AD3D1]/30 focus:border-[#7AD3D1] focus:ring-[#7AD3D1]/30"
                    {...field}
                  />
                </FormControl>
                <FormMessage className="text-[#F65075]" />
              </FormItem>
            )}
          />
        </motion.div>

        <motion.div variants={itemVariants}>
          <Button
            type="submit"
            className="w-full bg-[#F65075] hover:bg-[#F65075]/90 text-white rounded-full py-4 h-auto font-medium text-base"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Logging in...
              </>
            ) : (
              "Log In"
            )}
          </Button>
        </motion.div>
      </form>
    </Form>
  );
}
