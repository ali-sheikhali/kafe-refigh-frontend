"use client";

import { useEffect } from "react";
import toast from "react-hot-toast";

export default function CategoriesError() {
  useEffect(() => {
    toast.error("دریافت دسته‌بندی‌ها با مشکل مواجه شد.");
  }, []);

  return null;
}