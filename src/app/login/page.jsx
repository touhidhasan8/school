"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Eye, EyeSlash, GraduationCap } from "@gravity-ui/icons";
import { Button } from "@heroui/react";
import { authClient } from "@/lib/auth-client";

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const { error } = await authClient.signIn.email({
        email: e.target.email.value,
        password: e.target.password.value,
      });

      if (error) return setError(error.message);

      router.push("/");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle =
    "w-full rounded-lg border border-default-300 bg-background px-4 py-3 text-sm outline-none focus:border-primary";

  return (
    <main className="flex min-h-screen items-center justify-center bg-default-50 p-4 dark:bg-background">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-2xl border border-default-200 bg-background shadow-lg md:grid-cols-2">

        {/* School Info */}
        <section className="hidden flex-col justify-between bg-primary p-10 md:flex">
          <div>
            <GraduationCap className="mb-6 h-12 w-12" />
            <h1 className="text-3xl font-bold">
              Moria Government Primary School
            </h1>
            <p className="mt-4 text-sm leading-7">
              Welcome back! Login to access your school portal and stay
              connected with our school community.
            </p>
          </div>

          <Image
            src="/school.png"
            alt="School Logo"
            width={55}
            height={55}
            priority
            className="h-14 w-14 object-contain"
          />

          <p className="text-sm">Gabtali, Bogura, Bangladesh</p>
        </section>

        {/* Login Form */}
        <section className="flex items-center p-6 sm:p-10">
          <div className="w-full">
            <h2 className="text-2xl font-bold">Welcome Back!</h2>
            <p className="mb-7 mt-2 text-sm text-default-500">
              Please enter your account details.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Email Address
                </label>
                <input
                  name="email"
                  type="email"
                  placeholder="example@gmail.com"
                  className={inputStyle}
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Password
                </label>
                <div className="relative">
                  <input
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    className={`${inputStyle} pr-12`}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-default-500"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? (
                      <EyeSlash className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </div>

              {error && <p className="text-sm text-danger">{error}</p>}

              <Button
                type="submit"
                className="w-full bg-primary font-semibold text-white"
                isDisabled={loading}
              >
                {loading ? "Signing In..." : "Login"}
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-default-500">
              Don't have an account?{" "}
              <Link href="/signup" className="font-semibold text-primary">
                Sign Up
              </Link>
            </p>

            <p className="mt-8 text-center text-xs text-default-400">
              © {new Date().getFullYear()} Moria Government Primary School.
              All rights reserved.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
