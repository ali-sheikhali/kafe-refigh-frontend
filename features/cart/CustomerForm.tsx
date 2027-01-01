"use client";

import { useState } from "react";

export type CustomerInfo = {
  customer_name: string;
  customer_phone: string;
  address: string;
};

const initialForm: CustomerInfo = {
  customer_name: "",
  customer_phone: "",
  address: "",
};

export default function CustomerForm() {
  const [form, setForm] = useState<CustomerInfo>(initialForm);

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    console.log("submit:", form);
    
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-4 flex flex-col gap-4 rounded-2xl border border-primary/15 bg-white p-4 shadow-sm"
    >
      <h2 className="text-base font-bold text-primary">اطلاعات مشتری</h2>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="customer_name" className="text-sm font-medium text-third">
          نام مشتری
        </label>
        <input
          id="customer_name"
          name="customer_name"
          type="text"
          value={form.customer_name}
          onChange={handleChange}
          required
          maxLength={100}
          placeholder="نام و نام خانوادگی"
          className="w-full rounded-xl border border-primary/20 px-4 py-2.5 text-sm text-third outline-none transition-colors focus:border-primary"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="customer_phone" className="text-sm font-medium text-third">
          شماره تماس
        </label>
        <input
          id="customer_phone"
          name="customer_phone"
          type="tel"
          inputMode="numeric"
          value={form.customer_phone}
          onChange={handleChange}
          required
          pattern="09\d{9}"
          maxLength={11}
          placeholder="09xxxxxxxxx"
          dir="ltr"
          className="w-full rounded-xl border border-primary/20 px-4 py-2.5 text-sm text-third outline-none transition-colors focus:border-primary text-right"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="address" className="text-sm font-medium text-third">
          آدرس
        </label>
        <textarea
          id="address"
          name="address"
          value={form.address}
          onChange={handleChange}
          required
          rows={3}
          placeholder="آدرس دقیق تحویل سفارش"
          className="w-full resize-none rounded-xl border border-primary/20 px-4 py-2.5 text-sm text-third outline-none transition-colors focus:border-primary"
        />
      </div>

      <button
        type="submit"
        className="rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-white transition-opacity hover:opacity-90 cursor-pointer"
      >
        ثبت سفارش
      </button>
    </form>
  );
}
