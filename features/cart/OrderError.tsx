"use client";

import { useEffect } from "react";
import toast from "react-hot-toast";

export default function OrderError() {
  useEffect(() => {
    toast.error("ثبت سفارش با مشکل مواجه شد.");
  }, []);

  return null;
}
