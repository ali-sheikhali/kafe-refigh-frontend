"use client";

import { useEffect } from "react";
import toast from "react-hot-toast";

export default function ProductsError() {
  useEffect(() => {
    toast.error("دریافت محصولات با مشکل مواجه شد.");
  }, []);

  return null;
}
