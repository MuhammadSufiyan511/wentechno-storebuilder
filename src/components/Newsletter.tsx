import { useState } from 'react';
import { Send, Check, Gift } from 'lucide-react';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-primary-600 via-primary-700 to-purple-700 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-purple-400/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white/90 text-sm font-medium mb-6 border border-white/10">
          <Gift className="w-4 h-4" />
          Get 20% off your first order
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
          Stay in the Loop
        </h2>
        <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
          Subscribe to our newsletter and be the first to know about new arrivals, exclusive deals, and style inspirations.
        </p>

        {submitted ? (
          <div className="inline-flex items-center gap-3 px-8 py-4 bg-white/10 backdrop-blur-md rounded-2xl text-white border border-white/20 animate-fade-in-up">
            <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center">
              <Check className="w-5 h-5 text-white" />
            </div>
            <div className="text-left">
              <p className="font-semibold">You're in!</p>
              <p className="text-white/70 text-sm">Check your inbox for your 20% discount code.</p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-3 max-w-lg mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="w-full px-6 py-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-white/50 outline-none focus:bg-white/15 focus:border-white/40 focus:ring-4 focus:ring-white/10 transition-all"
              required
            />
            <button
              type="submit"
              className="w-full sm:w-auto px-8 py-4 bg-white text-primary-700 font-semibold rounded-2xl hover:bg-white/90 transition-all duration-300 flex items-center justify-center gap-2 shadow-xl hover:-translate-y-0.5 flex-shrink-0"
            >
              Subscribe
              <Send className="w-4 h-4" />
            </button>
          </form>
        )}

        <p className="text-white/40 text-xs mt-4">No spam, unsubscribe anytime. We respect your privacy.</p>
      </div>
    </section>
  );
}
