"use client";
import { TextField } from "@/components/Form/fields/TextField";
import { GenericForm, GenericFormRef } from "@/components/Form/GenericForm";
import Image from "next/image";
import React, { useRef, useState } from "react";
import z from "zod";
import { PiWarningLight } from "react-icons/pi";

export const loginSchema = z.object({
  user_id: z.string().nonempty({ message: "Input valid user id" }),
});

type FormType = z.infer<typeof loginSchema>;

const initialValues: FormType = {
  user_id: "",
};

// Define payment methods
const paymentMethods = [
  {
    id: "bkash",
    label: "bKash",
    img: "https://icon2.cleanpng.com/lnd/20241225/uw/77508cc5e260af30c8590c31cb25ef.webp",
  },
  {
    id: "nagad",
    label: "Nagad",
    img: "https://www.logo.wine/a/logo/Nagad/Nagad-Logo.wine.svg",
  },
];

export default function PaymentSelection() {
  const formRef = useRef<GenericFormRef<FormType>>(null);
  const [selectedPayment, setSelectedPayment] = useState(paymentMethods[0].id); // initial selected
  const handleSubmit = (data: FormType | React.FormEvent<HTMLFormElement>) => {
    console.log("Form Data:", data);
    console.log("Selected Payment Method:", selectedPayment);
  };

  return (
    <div>
      <GenericForm
        schema={loginSchema}
        initialValues={initialValues}
        onSubmit={handleSubmit}
        ref={formRef}
      >
        <div className="space-y-4">
          <TextField
            name="user_id"
            label="User ID"
            type="text"
            placeholder="Enter your user ID"
            inputClass="px-3 text-gray-900"
            labelClass=""
          />
        </div>
      </GenericForm>

      <div className="mt-6">
        <h6 className="mb-5 font-semibold text-main">Select one option</h6>
        <div className="grid grid-cols-2 gap-3">
          {paymentMethods.map((method) => (
            <div
              key={method.id}
              className={`cursor-pointer border rounded-lg p-2 flex items-center justify-center transition-all
                ${
                  selectedPayment === method.id
                    ? "border-blue-500 bg-blue-50 scale-105"
                    : "border-gray-200 hover:scale-105"
                }`}
              onClick={() => setSelectedPayment(method.id)}
            >
              <Image
                className="w-full h-20 object-contain"
                src={method.img}
                alt={method.label}
                width={128}
                height={128}
              />
            </div>
          ))}
        </div>
        <ul className="text-[14px] mt-5">
          <li className="flex items-center font-medium text-yellow-500">
            <PiWarningLight className="mr-3" /> প্রোডাক্ট কিনতে আপনার
            প্রয়োজন 0 টাকা।
          </li>
        </ul>
      </div>
    </div>
  );
}
