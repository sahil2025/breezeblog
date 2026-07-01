// Syntax Error (Self-Healing Failed): Unbalanced curly braces '{'. Unmatched count: 2
import React from 'react';
import Header from '../components/Header';

const ContactPage = () => {
  try {
    return (
      <div className="min-h-screen flex flex-col bg-[#0b0f19] text-[#10b981]">
        <Header />
        <main className="flex-1 container mx-auto p-12 pt-24 md:p-24">
          <section className="glassmorphism-card bg-[rgba(11,15,25,0.5)] rounded-2xl shadow-lg p-12">
            <h1 className="text-3xl font-bold mb-4">Get in Touch</h1>
            <p className="text-lg mb-8"> 
              If you have any questions, suggestions, or just want to say hello, please don't hesitate to contact me.
            </p>
            <form className="flex flex-col gap-4">
              <input type="text" placeholder="Name" className="rounded-lg p-2 bg-[#0f172a] text-[#10b981] border border-[#6366f1]" />
              <input type="email" placeholder="Email" className="rounded-lg p-2 bg-[#0f172a] text-[#10b981] border border-[#6366f1]" />
              <textarea placeholder="Message" className="rounded-lg p-2 bg-[#0f172a] text-[#10b981] border border-[#6366f1]" />
              <button type="submit" className="rounded-lg p-2 bg-[#10b981] text-[#0b0f19] hover:scale-105 transition duration-200"> 
                Send Message 
              </button>
            </form>
          </section>
        </main>
      </div>
    );
  } catch (error) {
    console.error('Error rendering ContactPage:', error);
    return <div>Error rendering ContactPage</div>;
  }
};

export default ContactPage;