"use client";
import { SubmitButton } from "@/components/Form/fields/SubmitButton";
import { TextField } from "@/components/Form/fields/TextField";
import { GenericForm, GenericFormRef } from "@/components/Form/GenericForm";
import React, { useRef } from "react";
import z from "zod";
import { FcGoogle } from "react-icons/fc";
import Link from "next/link";

const loginSchema = z.object({
  email: z.string().nonempty({ message: "Enter your valid email" }),
  password: z.string().nonempty({ message: "Enter valid password" }),
});

type FormType = z.infer<typeof loginSchema>;

const initialValues: FormType = {
  email: "",
  password: "",
};

export default function LoginPage() {
  const formRef = useRef<GenericFormRef<FormType>>(null);
  const handleSubmit = (data: FormType | React.FormEvent<HTMLFormElement>) => {
    console.log("Form Data:", data);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Welcome Back</h1>
          <p className="text-sm text-gray-500 mt-2">
            Please login to your account
          </p>
        </div>
        <GenericForm
          schema={loginSchema}
          initialValues={initialValues}
          onSubmit={handleSubmit}
          ref={formRef}
        >
          <div className="space-y-5">
            <TextField
              name="email"
              label="Email"
              type="email"
              placeholder="Enter your email"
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
            <SubmitButton
              width="full"
              label="Login"
              // isLoading={isPending}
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

        {/* Footer Links */}
        <div className="mt-6 flex items-center justify-between text-sm text-gray-600">
          <Link href="#" className="hover:text-indigo-600">
            Forgot password?
          </Link>
          <Link href="/sign-up" className="hover:text-indigo-600">
            Create account
          </Link>
        </div>
      </div>
    </div>
  );
}
