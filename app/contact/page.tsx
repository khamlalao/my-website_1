"use client";
import { supabase } from "@/lib/supabase";
import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const submit = async () => {
    await supabase.from("contacts").insert(form);
    alert("Message sent");
  };

  return (
    <div className="max-w-xl mx-auto px-6 py-20">
      <h1 className="text-3xl font-bold mb-6">Contact</h1>

      <input className="border p-3 w-full mb-3" placeholder="Name"
        onChange={(e) => setForm({ ...form, name: e.target.value })} />

      <input className="border p-3 w-full mb-3" placeholder="Email"
        onChange={(e) => setForm({ ...form, email: e.target.value })} />

      <textarea className="border p-3 w-full mb-3" placeholder="Message"
        onChange={(e) => setForm({ ...form, message: e.target.value })} />

      <button onClick={submit}
        className="bg-blue-600 text-white px-6 py-3 rounded">
        Send
      </button>
    </div>
  );
}