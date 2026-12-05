'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Mail, Phone, Clock, MapPin, CheckCircle2, Send, AlertCircle } from 'lucide-react';

export default function ContactSection() {
  const searchParams = useSearchParams();
  const puppyQuery = searchParams.get('puppy');

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [formData, setFormData] = useState(() => ({
    name: '',
    email: '',
    phone: '',
    topic: 'Available Puppy Inquiry',
    message: puppyQuery
      ? `Hello, I would like to learn more about ${puppyQuery} and upcoming availability.`
      : '',
  }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        setSubmitError(
          result.error ||
            'Unable to send your message right now. Please email concierge@royalcrowndachshund.com.'
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setSubmitError(
        'Network error while sending message. Please try again or email concierge@royalcrowndachshund.com.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-12 sm:py-16 bg-[#FAF8F5] border-b border-[#E8DFD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#8B4513] mb-2">
            <span>Direct Concierge Desk</span>
            <span aria-hidden="true">·</span>
            <span>Reach Our Family Staff</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#2D1B11] text-balance">
            Connect with Our Dachshund Specialists
          </h1>
          <p className="text-sm sm:text-base text-[#5A493D] mt-3 leading-relaxed">
            Whether you have questions regarding upcoming whelping dates, want to schedule a private ranch visit, or need advice on puppy preparation, our family is here to assist.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left Column: Contact Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-[#E8DFD3] shadow-xs">
            {submitted ? (
              <div className="text-center py-12 space-y-4 animate-in fade-in">
                <div className="w-14 h-14 bg-[#EAF2E8] text-[#2D5A27] rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h2 className="font-serif font-bold text-2xl text-[#2D1B11]">
                  Message Received, {formData.name || 'Friend'}!
                </h2>
                <p className="text-xs sm:text-sm text-[#5A493D] max-w-md mx-auto leading-relaxed">
                  Thank you for reaching out to Royal Crown Dachshunds. One of our adoption directors will respond via email and telephone within 4 business hours.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: '',
                      email: '',
                      phone: '',
                      topic: 'Available Puppy Inquiry',
                      message: '',
                    });
                  }}
                  className="px-5 py-2.5 bg-[#2D1B11] text-white text-xs font-semibold rounded hover:bg-[#4A2E1B] transition-colors cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                {submitError && (
                  <div className="p-3.5 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-xs text-red-800">
                    <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                    <span>{submitError}</span>
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-semibold text-[#2D1B11] block mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Johnathan Miller"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full min-h-[48px] px-3.5 py-2.5 bg-white border border-[#D8CEBE] rounded-md focus:border-[#8B4513] focus:outline-none text-sm text-[#2D1B11]"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-[#2D1B11] block mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="johnathan@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full min-h-[48px] px-3.5 py-2.5 bg-white border border-[#D8CEBE] rounded-md focus:border-[#8B4513] focus:outline-none text-sm text-[#2D1B11]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-semibold text-[#2D1B11] block mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="(800) 555-0199"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full min-h-[48px] px-3.5 py-2.5 bg-white border border-[#D8CEBE] rounded-md focus:border-[#8B4513] focus:outline-none text-sm text-[#2D1B11]"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-[#2D1B11] block mb-1">Inquiry Topic</label>
                    <select
                      value={formData.topic}
                      onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                      className="w-full min-h-[48px] px-3.5 py-2.5 bg-white border border-[#D8CEBE] rounded-md focus:border-[#8B4513] focus:outline-none text-sm text-[#2D1B11]"
                    >
                      <option>Available Puppy Inquiry</option>
                      <option>Schedule In-Person Estate Visit</option>
                      <option>Future Litter Waitlist Consultation</option>
                      <option>Flight Nanny Safe Transport Question</option>
                      <option>Health Guarantee &amp; Pedigree Inquiry</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="font-semibold text-[#2D1B11] block mb-1">
                    How Can We Help You? *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us about the puppy coat, gender, or timing you desire..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-3 bg-white border border-[#D8CEBE] rounded-md focus:border-[#8B4513] focus:outline-none text-sm text-[#2D1B11]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full min-h-[48px] py-3 bg-[#2D1B11] hover:bg-[#4A2E1B] text-white text-xs sm:text-sm font-semibold rounded-md shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span>Submitting Message...</span>
                  ) : (
                    <>
                      <span>Transmit Message to Concierge</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Information, Phone, Address, Hours */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 rounded-xl border border-[#E8DFD3] space-y-4">
              <h2 className="font-serif font-bold text-xl text-[#2D1B11]">
                Direct Contact Points
              </h2>

              <div className="space-y-3.5 text-xs text-[#5A493D]">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#8B4513] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[#7A6A5E] block">Telephone Helpline:</span>
                    <a
                      href="tel:18005553694"
                      className="font-semibold text-sm text-[#2D1B11] hover:underline"
                    >
                      (800) 555-DOXIE / (800) 555-3694
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#8B4513] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[#7A6A5E] block">Adoption Inquiries:</span>
                    <a
                      href="mailto:concierge@royalcrowndachshund.com"
                      className="font-semibold text-[#2D1B11] hover:underline"
                    >
                      concierge@royalcrowndachshund.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#8B4513] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[#7A6A5E] block">Office &amp; Visiting Hours:</span>
                    <span className="font-medium text-[#2D1B11]">
                      Monday – Saturday: 9:00 AM – 6:00 PM CST
                    </span>
                    <span className="text-[11px] text-[#7A6A5E] block">
                      Sunday: Private Gotcha Day pick-ups only by reservation
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Estate Locations */}
            <div className="bg-white p-6 rounded-xl border border-[#E8DFD3] space-y-3 text-xs text-[#5A493D]">
              <h3 className="font-serif font-bold text-lg text-[#2D1B11] flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#8B4513]" />
                <span>Our Physical Estate Locations</span>
              </h3>

              <div className="p-3 bg-[#FAF8F5] rounded-lg border border-[#E8DFD3] space-y-1">
                <strong className="text-[#2D1B11] block">Texas Hill Country Estate (Headquarters):</strong>
                <p>4820 Royal Crown Way, Fredericksburg, TX 78624</p>
                <p className="text-[11px] text-[#8B4513]">
                  Serving Austin, San Antonio, Dallas, Houston &amp; Southwest adopters
                </p>
              </div>

              <div className="p-3 bg-[#FAF8F5] rounded-lg border border-[#E8DFD3] space-y-1">
                <strong className="text-[#2D1B11] block">Ohio Valley Estate (Midwest Branch):</strong>
                <p>1420 Buckeye Run, Wooster, OH 44691</p>
                <p className="text-[11px] text-[#8B4513]">
                  Serving Columbus, Cleveland, Chicago, Pittsburgh &amp; East Coast adopters
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
