// filename: App.jsx
// Simple, responsive React single-file website using Tailwind CSS
// Requires: Tailwind CSS set up in your project (e.g., create-react-app + Tailwind / Vite + Tailwind)

import React from "react";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 antialiased">
      {/* NAV */}
      <header className="bg-white shadow-sm sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold">IT</div>
            <h1 className="text-lg font-semibold">SimpleReact</h1>
          </div>
          <nav className="hidden md:flex gap-6 text-sm">
            <a href="#features" className="hover:text-indigo-600">Features</a>
            <a href="#pricing" className="hover:text-indigo-600">Pricing</a>
            <a href="#contact" className="hover:text-indigo-600">Contact</a>
          </nav>
          <div className="hidden md:block">
            <button className="px-4 py-2 rounded-md bg-indigo-600 text-white text-sm hover:bg-indigo-700">Get Started</button>
          </div>
          <div className="md:hidden">
            {/* simple hamburger (non-interactive) */}
            <button aria-label="menu" className="p-2 rounded-md">
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <main>
        <section className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-4xl font-extrabold leading-tight">A simple React website — clean, fast, responsive.</h2>
            <p className="mt-4 text-gray-600">Perfect starter template for small projects, portfolios, or landing pages. Built with React + Tailwind CSS.</p>

            <div className="mt-6 flex gap-4">
              <a href="#contact" className="px-5 py-3 rounded-md bg-indigo-600 text-white shadow hover:bg-indigo-700">Contact Us</a>
              <a href="#features" className="px-5 py-3 rounded-md border border-gray-200 text-gray-700 hover:bg-gray-50">Learn More</a>
            </div>

            <div className="mt-8 flex flex-wrap gap-4 text-sm text-gray-500">
              <div className="flex items-center gap-3"><strong>✓</strong> Fast setup</div>
              <div className="flex items-center gap-3"><strong>✓</strong> Responsive</div>
              <div className="flex items-center gap-3"><strong>✓</strong> Accessible</div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=60" alt="illustration" className="rounded-xl w-full h-64 object-cover"/>
          </div>
        </section>

        {/* FEATURES */}
        <section id="features" className="bg-white border-t py-12">
          <div className="max-w-6xl mx-auto px-6">
            <h3 className="text-2xl font-bold">Features</h3>
            <p className="mt-2 text-gray-600">Small, composable sections you can reuse across your project.</p>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 bg-gray-50 rounded-lg">
                <h4 className="font-semibold">Responsive</h4>
                <p className="mt-2 text-sm text-gray-600">Looks great on phones, tablets and desktop.</p>
              </div>
              <div className="p-6 bg-gray-50 rounded-lg">
                <h4 className="font-semibold">Accessible</h4>
                <p className="mt-2 text-sm text-gray-600">Semantic markup and focus-friendly controls.</p>
              </div>
              <div className="p-6 bg-gray-50 rounded-lg">
                <h4 className="font-semibold">Easy to customize</h4>
                <p className="mt-2 text-sm text-gray-600">Well-structured styles using Tailwind utility classes.</p>
              </div>
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section id="pricing" className="max-w-6xl mx-auto px-6 py-12">
          <h3 className="text-2xl font-bold">Pricing</h3>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card title="Hobby" price="Free" features={["1 project", "Community support"]} />
            <Card title="Pro" price="₹999/mo" features={["Unlimited projects", "Email support"]} highlight />
            <Card title="Enterprise" price="Custom" features={["SLA & onboarding", "Priority support"]} />
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="bg-indigo-50 py-12">
          <div className="max-w-3xl mx-auto px-6 bg-white p-8 rounded-xl shadow">
            <h3 className="text-xl font-bold">Contact Us</h3>
            <p className="mt-2 text-gray-600">Send a message and we'll get back to you within 1-2 business days.</p>

            <form className="mt-6 grid grid-cols-1 gap-4">
              <div>
                <label className="text-sm font-medium">Name</label>
                <input className="mt-1 block w-full rounded-md border-gray-200 shadow-sm p-3" placeholder="Your name" />
              </div>
              <div>
                <label className="text-sm font-medium">Email</label>
                <input className="mt-1 block w-full rounded-md border-gray-200 shadow-sm p-3" placeholder="you@example.com" />
              </div>
              <div>
                <label className="text-sm font-medium">Message</label>
                <textarea className="mt-1 block w-full rounded-md border-gray-200 shadow-sm p-3" rows={4} placeholder="How can we help?" />
              </div>
              <div className="flex justify-end">
                <button type="submit" className="px-5 py-3 rounded-md bg-indigo-600 text-white">Send</button>
              </div>
            </form>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="mt-12 border-t bg-white">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between">
          <p className="text-sm text-gray-500">© {new Date().getFullYear()} SimpleReact — All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0 text-sm">
            <a href="#" className="hover:text-indigo-600">Privacy</a>
            <a href="#" className="hover:text-indigo-600">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Card({ title, price, features, highlight }) {
  return (
    <div className={`p-6 rounded-xl border ${highlight ? 'border-indigo-300 shadow-lg' : 'border-gray-100'} bg-white`}>
      <h4 className="text-lg font-semibold">{title}</h4>
      <div className="mt-2 text-2xl font-bold">{price}</div>
      <ul className="mt-4 space-y-2 text-sm text-gray-600">
        {features.map((f) => (
          <li key={f} className="flex items-center gap-2">• {f}</li>
        ))}
      </ul>
      <button className={`mt-6 w-full py-2 rounded-md ${highlight ? 'bg-indigo-600 text-white' : 'border border-gray-200'}`}>Choose</button>
    </div>
  );
}
