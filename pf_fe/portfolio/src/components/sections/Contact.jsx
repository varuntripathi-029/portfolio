import React from 'react';
import { Mail, Send } from 'lucide-react';
import { useContact } from '../../hooks/useContact';

export const Contact = () => {
  const { formData, submitStatus, handleChange, handleSubmit } = useContact();

  return (
    <section id="contact" className="min-h-screen py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Mail className="w-8 h-8 text-cyan-400" />
            <h2 className="text-4xl md:text-5xl font-bold">Get in Touch</h2>
          </div>
          <p className="text-gray-400 text-lg">
            Have a project in mind? Let's talk!
          </p>
        </div>

        <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-8">
          <div className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-cyan-500 text-gray-100"
                placeholder="Your name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-cyan-500 text-gray-100"
                placeholder="your.email@example.com"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-cyan-500 text-gray-100 resize-none"
                placeholder="Tell me about your project..."
              />
            </div>

            {submitStatus.message && (
              <div
                className={`p-4 rounded-lg ${
                  submitStatus.type === 'success'
                    ? 'bg-green-500/20 border border-green-500/50 text-green-400'
                    : submitStatus.type === 'error'
                    ? 'bg-red-500/20 border border-red-500/50 text-red-400'
                    : 'bg-cyan-500/20 border border-cyan-500/50 text-cyan-400'
                }`}
              >
                {submitStatus.message}
              </div>
            )}

            <button
              onClick={handleSubmit}
              disabled={submitStatus.type === 'loading'}
              className="w-full px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span>
                {submitStatus.type === 'loading' ? 'Sending...' : 'Send Message'}
              </span>
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};