"use client";
import React, { useRef } from "react";
import { GenericForm, GenericFormRef } from "@/components/Form/GenericForm";
import { TextField } from "@/components/Form/fields/TextField";
import { SubmitButton } from "@/components/Form/fields/SubmitButton";
import { FcGoogle } from "react-icons/fc";
import z from "zod";
import Link from "next/link";

const signUpSchema = z
  .object({
    name: z.string().nonempty({ message: "Enter your name" }),
    email: z.string().email({ message: "Enter a valid email" }),
    phone: z.string().min(10, { message: "Enter a valid phone number" }),
    password: z
      .string()
      .min(6, { message: "Password must be at least 6 characters" }),
    confirm_password: z.string().nonempty({ message: "Confirm your password" }),
  })
  .refine((data) => data.password === data.confirm_password, {
    message: "Passwords do not match",
    path: ["confirm_password"],
  });

type FormType = z.infer<typeof signUpSchema>;

const initialValues: FormType = {
  name: "",
  email: "",
  phone: "",
  password: "",
  confirm_password: "",
};

export default function SignUpPage() {
  const formRef = useRef<GenericFormRef<FormType>>(null);

  const handleSubmit = (data: FormType | React.FormEvent<HTMLFormElement>) => {
    console.log("SignUp Data:", data);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Create Account</h1>
          <p className="text-sm text-gray-500 mt-2">Join us by signing up</p>
        </div>

        {/* Form */}
        <GenericForm
          schema={signUpSchema}
          initialValues={initialValues}
          onSubmit={handleSubmit}
          ref={formRef}
        >
          <div className="space-y-5">
            <TextField
              name="name"
              label="Full Name"
              type="text"
              placeholder="Enter your name"
              inputClass="px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-900"
              labelClass="text-sm font-medium text-gray-700"
            />
            <TextField
              name="email"
              label="Email"
              type="email"
              placeholder="Enter your email"
              inputClass="px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-900"
              labelClass="text-sm font-medium text-gray-700"
            />
            <TextField
              name="phone"
              label="Phone"
              type="number"
              placeholder="Enter your phone number"
              inputClass="px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-900"
              labelClass="text-sm font-medium text-gray-700"
            />
            <TextField
              name="password"
              label="Password"
              type="password"
              placeholder="Enter your password"
              inputClass="px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-900"
              labelClass="text-sm font-medium text-gray-700"
            />
            <TextField
              name="confirm_password"
              label="Confirm Password"
              type="password"
              placeholder="Confirm your password"
              inputClass="px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-900"
              labelClass="text-sm font-medium text-gray-700"
            />
            <SubmitButton
              width="full"
              label="Sign Up"
              loadingLabel="Processing.."
              className="w-full py-3 rounded-xl bg-indigo-600 text-white font-semibold shadow-md hover:bg-indigo-700 transition"
            />
          </div>
        </GenericForm>

        {/* Divider */}
        <div className="my-6 flex items-center">
          <hr className="flex-1 border-gray-300" />
          <span className="px-3 text-sm text-gray-500">OR</span>
          <hr className="flex-1 border-gray-300" />
        </div>

        {/* Google Login Button */}
        <button
          type="button"
          className="w-full flex items-center justify-center gap-3 border border-gray-300 rounded-xl py-3 bg-white shadow-sm hover:bg-gray-50 transition"
        >
          <FcGoogle className="text-xl" />
          <span className="text-gray-700 font-medium">
            Continue with Google
          </span>
        </button>

        {/* Footer */}
        <div className="mt-6 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-medium text-indigo-600 hover:text-indigo-700"
          >
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}
