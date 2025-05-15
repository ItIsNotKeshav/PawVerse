"use client";

import { useState } from "react";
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
import { signUpFormSchema } from "@/schemas/auth";

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5 },
  },
};

export function SignUpForm({
  onModeChangeAction,
}: {
  onModeChangeAction: () => void;
}) {
  const router = useRouter();
  const { setAuthenticated, setEmail } = useUserStore();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof signUpFormSchema>>({
    resolver: zodResolver(signUpFormSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: z.infer<typeof signUpFormSchema>) {
    setIsLoading(true);

    try {
      // Check if user already exists
      const { data: existingUser } = await supabase
        .from("users")
        .select("email")
        .eq("email", values.email)
        .single();

      if (existingUser) {
        toast("Email already registered", {
          style: {
            color: "red",
          },
        });
        return;
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(values.password, 10);

      // Create new user
      const { error: createError } = await supabase.from("users").insert([
        {
          name: values.name,
          email: values.email,
          password: hashedPassword,
        },
      ]);

      if (createError) {
        throw createError;
      }

      setAuthenticated(true);
      setEmail(values.email);
      toast("Account created succesfully!", {
        style: {
          color: "green",
        },
      });
      router.push("/dashboard");
    } catch (err) {
      console.error("Signup error:", err);
      toast.error("Something went wrong during signup");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        <motion.div variants={itemVariants}>
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-[#2B6670]">Name</FormLabel>
                <FormControl>
                  <Input
                    placeholder="John Doe"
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
                Creating account...
              </>
            ) : (
              "Sign Up"
            )}
          </Button>
        </motion.div>
      </form>
    </Form>
  );
}
