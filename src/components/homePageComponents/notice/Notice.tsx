"use client";
import React, { useState } from "react";
import { X } from "lucide-react";
import MainContainer from "@/shared/container/MainContainer";

export default function Notice() {
  const [visible, setVisible] = useState(true);

  return (
    <div className={`w-full md:px-5 px-3 ${!visible ? "hidden" : ""}`}>
      <MainContainer className="w-full bg-red-500/90 text-white p-4 rounded-xl shadow-md relative">
        {/* Close Button */}
        <button
          onClick={() => setVisible(false)}
          className="absolute top-2 right-2 text-white hover:text-gray-200 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Content */}
        <h6 className="text-lg font-semibold mb-1">📢 Notice</h6>
        <p className="text-sm leading-relaxed">
          এখন থেকে আমাদের সাইটে রাত দিন ২৪ ঘন্টা অর্ডার করতে পারবেন। ধন্যবাদ।
          <br />
          যে কোন সমস্যায় WhatsApp:{" "}
          <a
            href="https://wa.me/01721627441"
            className="underline font-medium hover:text-gray-200"
          >
            01721627441
          </a>
        </p>
      </MainContainer>
    </div>
  );
}
