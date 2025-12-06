// app/components/FAQ.tsx
"use client";
import React, { useState } from "react";

const Item = ({ q, a }: { q: string; a: string }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-100 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen((s) => !s)}
        className="w-full px-5 py-4 text-left flex items-center justify-between"
      >
        <span className="font-semibold">{q}</span>
        <span className="text-primary">{open ? "−" : "+"}</span>
      </button>
      {open && <div className="px-5 pb-4 text-sm text-gray-600">{a}</div>}
    </div>
  );
};

export default function FAQ() {
  return (
    <section className="px-8 md:px-20 py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h3 className="text-3xl font-extrabold mb-2">Frequently asked questions</h3>
          <p className="text-gray-500">Got questions? We’ve got the answers to help you get started smoothly.</p>
        </div>

        <div className="space-y-4">
          <Item q="How Many Applicants Can I Expect To Get?" a="Answer: Depends on listing and season — we help you maximize visibility." />
          <Item q="How Many Applicants Will I Get?" a="Answer: Varies — we provide tips to increase engagement." />
          <Item q="What If We Want To Bring Someone Full Time?" a="Answer: Contact our support for long-term booking transformation." />
          <Item q="How Do Refunds Work?" a="Answer: Refunds follow our refund policy; contact support for case-by-case handling." />
        </div>
      </div>
    </section>
  );
}
