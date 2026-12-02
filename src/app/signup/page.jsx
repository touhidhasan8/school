"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Eye, EyeSlash, GraduationCap } from "@gravity-ui/icons";
import { Button } from "@heroui/react";
import { signUp } from "@/lib/auth-client";

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const inputStyle =
    "w-full rounded-lg border border-default-300 bg-background px-4 py-3 text-sm outline-none focus:border-primary";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const form = new FormData(e.currentTarget);
    const password = form.get("password");

    if (password !== form.get("confirmPassword")) {
      return setError("Passwords do not match!");
    }

    setLoading(true);

    try {
      const { error } = await signUp.email({
        name: `${form.get("firstName")} ${form.get("lastName")}`,
        email: form.get("email"),
        password,
        image: form.get("image") || undefined,
      });

      if (error) {
        setError(error.message);
        return;
      }

      window.location.href = "/";
    } catch {
      setError("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-default-50 p-4">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-2xl border border-default-200 bg-background shadow-lg md:grid-cols-2">

        {/* School Information */}
        <div className="hidden flex-col justify-between bg-primary p-10 text-white md:flex">
          <div>
            <GraduationCap className="mb-6 h-12 w-12" />
            <h1 className="text-3xl font-bold">
              Moria Government Primary School
            </h1>
            <p className="mt-4 text-sm leading-7">
              Join our school community and start your educational journey.
            </p>
          </div>

          <div>
            <Image src="/school.png" alt="School Logo" width={70} height={70} />
            <p className="mt-3 text-sm">Gabtali, Bogura, Bangladesh</p>
          </div>
        </div>

        {/* Signup Form */}
        <div className="p-6 sm:p-10">
          <h2 className="text-2xl font-bold">Create Account</h2>
          <p className="mb-6 mt-2 text-sm text-default-500">
            Enter your information to register.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">

            <div className="grid grid-cols-2 gap-3">
              <input name="firstName" placeholder="First Name" className={inputStyle} required />
              <input name="lastName" placeholder="Last Name" className={inputStyle} required />
            </div>

            <input name="email" type="email" placeholder="Email Address" className={inputStyle} required />

            <div className="grid grid-cols-2 gap-3">
              <select name="requestedRole" className={inputStyle} defaultValue="student">
                <option value="student">Student</option>
                <option value="teacher">Teacher</option>
              </select>

              <input name="roll" placeholder="Roll / ID" className={inputStyle} />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <select name="gender" className={inputStyle} required defaultValue="">
                <option value="" disabled>Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>

              <input name="dateOfBirth" type="date" className={inputStyle} />
            </div>

            <input name="phone" type="tel" placeholder="Phone Number" className={inputStyle} />

            <input name="image" type="url" placeholder="Profile Image URL (Optional)" className={inputStyle} />

            <input name="address" placeholder="Address" className={inputStyle} />

            {/* Password */}
            <div className="relative">
              <input
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                minLength={8}
                className={`${inputStyle} pr-12`}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-default-500"
              >
                {showPassword ? <EyeSlash /> : <Eye />}
              </button>
            </div>

            {/* Confirm Password */}
            <div className="relative">
              <input
                name="confirmPassword"
                type={showConfirm ? "text" : "password"}
                placeholder="Confirm Password"
                minLength={8}
                className={`${inputStyle} pr-12`}
                required
              />
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-default-500"
              >
                {showConfirm ? <EyeSlash /> : <Eye />}
              </button>
            </div>

            {error && <p className="text-sm text-danger">{error}</p>}

            <Button
              type="submit"
              className="w-full bg-primary font-semibold text-white"
              isDisabled={loading}
            >
              {loading ? "Creating Account..." : "Create Account"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-default-500">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-primary">
              Login
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}