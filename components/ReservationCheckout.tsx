'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { PUPPIES_DATA, UPCOMING_LITTERS, US_STATE_SHIPPING } from '@/lib/puppyData';
import {
  ShieldCheck,
  CheckCircle2,
  Lock,
  CreditCard,
  Smartphone,
  Landmark,
  Wallet,
  Plane,
  Home,
  ArrowRight,
  ArrowLeft,
  Printer,
  AlertCircle,
} from 'lucide-react';

type PaymentMethod = 'credit-card' | 'chime' | 'apple-pay' | 'bank-transfer';

const PAYMENT_METHODS: {
  id: PaymentMethod;
  label: string;
  subtitle: string;
}[] = [
  {
    id: 'credit-card',
    label: 'Credit / Debit Card',
    subtitle: 'Visa, Mastercard, Amex',
  },
  {
    id: 'chime',
    label: 'Chime',
    subtitle: 'Instant Chime member transfer',
  },
  {
    id: 'apple-pay',
    label: 'Apple Pay',
    subtitle: 'Fast mobile wallet request',
  },
  {
    id: 'bank-transfer',
    label: 'Bank Transfer',
    subtitle: 'ACH or domestic bank wire',
  },
];

export default function ReservationCheckout() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const puppySlugParam = searchParams.get('puppy');
  const litterParam = searchParams.get('litter');
  const typeParam = searchParams.get('type');
  const stateParam = searchParams.get('state');

  const initialMatchedPuppy = puppySlugParam
    ? PUPPIES_DATA.find((p) => (p.slug === puppySlugParam || p.id === puppySlugParam) && p.status === 'Available')
    : undefined;
  const initialMatchedLitter = litterParam
    ? UPCOMING_LITTERS.find((l) => l.id === litterParam)
    : undefined;

  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [selectionType, setSelectionType] = useState<'specific-puppy' | 'upcoming-litter'>(() =>
    typeParam === 'waitlist' ? 'upcoming-litter' : 'specific-puppy'
  );
  const [selectedPuppyId, setSelectedPuppyId] = useState<string>(
    () => initialMatchedPuppy?.id || PUPPIES_DATA[0].id
  );
  const [selectedLitterId, setSelectedLitterId] = useState<string>(
    () => initialMatchedLitter?.id || UPCOMING_LITTERS[0].id
  );
  const [validationError, setValidationError] = useState<string | null>(null);

  const syncReserveQuery = (updates: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([k, v]) => {
      if (!v) params.delete(k);
      else params.set(k, v);
    });
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const [formData, setFormData] = useState(() => ({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: stateParam && US_STATE_SHIPPING[stateParam] ? stateParam : 'TX',
    zipCode: '',
    housingType: 'Single Family Home with Secure Fenced Yard',
    experienceLevel: 'Experienced Dachshund Parent',
    hoursAlone: '2 - 4 hours alone',
    hasOtherPets: 'Yes (1 gentle dog)',
    childrenInHome: 'None / Older teens',
    transportMethod: 'flight-nanny',
    preferredAirport: 'AUS (Austin-Bergstrom)',
    agreementAccepted: false,
    paymentMethod: 'credit-card' as PaymentMethod,
    cardNumber: '•••• •••• •••• 4242',
    cardExpiry: '12/28',
    cardCvc: '882',
    nameOnCard: '',
  }));

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmationId, setConfirmationId] = useState<string>('');

  const currentPuppy = PUPPIES_DATA.find((p) => p.id === selectedPuppyId) || PUPPIES_DATA[0];
  const currentLitter = UPCOMING_LITTERS.find((l) => l.id === selectedLitterId) || UPCOMING_LITTERS[0];

  const depositAmount = 500;
  const shippingEstimate =
    formData.transportMethod === 'flight-nanny'
      ? US_STATE_SHIPPING[formData.state]?.flightNannyEst || 450
      : formData.transportMethod === 'ground-vip'
      ? US_STATE_SHIPPING[formData.state]?.groundVipEst || 580
      : 200;

  const totalPuppyPrice = selectionType === 'specific-puppy' ? currentPuppy.price : 3400;
  const remainingBalance = totalPuppyPrice - depositAmount;

  const handleNext = async () => {
    setValidationError(null);
    if (step === 2) {
      if (!formData.fullName.trim() || !formData.email.trim() || !formData.phone.trim()) {
        setValidationError('Please fill in your full name, email address, and phone number to continue.');
        return;
      }
    }
    if (step === 4) {
      if (!formData.agreementAccepted) {
        setValidationError('Please review and check the deposit terms and health warranty agreement to proceed.');
        return;
      }
      setIsSubmitting(true);
      try {
        const response = await fetch('/api/reserve', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            selectionType,
            selectedPuppyId,
            selectedLitterId,
            fullName: formData.fullName,
            email: formData.email,
            phone: formData.phone,
            state: formData.state,
            housingType: formData.housingType,
            experienceLevel: formData.experienceLevel,
            hoursAlone: formData.hoursAlone,
            transportMethod: formData.transportMethod,
            paymentMethod: formData.paymentMethod,
            agreementAccepted: formData.agreementAccepted,
          }),
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok) {
          setValidationError(
            result.error ||
              'Unable to submit your reservation right now. Please contact concierge@royalcrowndachshund.com.'
          );
          return;
        }
        setConfirmationId(
          result.confirmationId || 'RCD-2026-' + Math.floor(1000 + Math.random() * 9000)
        );
        setStep(5);
      } catch {
        setValidationError(
          'Network error while submitting reservation. Please try again or email concierge@royalcrowndachshund.com.'
        );
      } finally {
        setIsSubmitting(false);
      }
      return;
    }
    setStep((prev) => (prev < 5 ? ((prev + 1) as 1 | 2 | 3 | 4 | 5) : prev));
  };

  const handleBack = () => {
    setValidationError(null);
    setStep((prev) => (prev > 1 ? ((prev - 1) as 1 | 2 | 3 | 4 | 5) : prev));
  };

  return (
    <section className="py-12 sm:py-16 bg-[#FAF8F5]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#8B4513] mb-2">
            <Lock className="w-3.5 h-3.5" />
            <span>Secure Puppy Reservation &amp; Deposit Checkout</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#2D1B11] text-balance">
            Reserve Your Dachshund Companion
          </h1>
          <p className="text-sm text-[#5A493D] mt-2">
            Complete our 4-step reservation checkout to secure your chosen puppy or priority litter placement with a $500 refundable deposit.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#E0D3C1] shadow-sm overflow-hidden">
          {/* Step Progress Indicator */}
          {step < 5 && (
            <div className="px-6 py-4 bg-[#F5EFE6] border-b border-[#E8DFD3] flex items-center justify-between text-xs text-[#6B5A4E]">
              <div className={`flex items-center gap-1.5 ${step >= 1 ? 'font-semibold text-[#2D1B11]' : ''}`}>
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] tabular-nums ${step >= 1 ? 'bg-[#2D1B11] text-white' : 'bg-stone-200'}`}>1</span>
                <span className="hidden sm:inline">Selection</span>
              </div>
              <span className="text-[#D8CEBE]">/</span>
              <div className={`flex items-center gap-1.5 ${step >= 2 ? 'font-semibold text-[#2D1B11]' : ''}`}>
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] tabular-nums ${step >= 2 ? 'bg-[#2D1B11] text-white' : 'bg-stone-200'}`}>2</span>
                <span className="hidden sm:inline">Adopter Profile</span>
              </div>
              <span className="text-[#D8CEBE]">/</span>
              <div className={`flex items-center gap-1.5 ${step >= 3 ? 'font-semibold text-[#2D1B11]' : ''}`}>
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] tabular-nums ${step >= 3 ? 'bg-[#2D1B11] text-white' : 'bg-stone-200'}`}>3</span>
                <span className="hidden sm:inline">Safe Transport</span>
              </div>
              <span className="text-[#D8CEBE]">/</span>
              <div className={`flex items-center gap-1.5 ${step >= 4 ? 'font-semibold text-[#2D1B11]' : ''}`}>
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] tabular-nums ${step >= 4 ? 'bg-[#2D1B11] text-white' : 'bg-stone-200'}`}>4</span>
                <span className="hidden sm:inline">Terms &amp; Deposit</span>
              </div>
            </div>
          )}

          <div className="p-6 sm:p-8 space-y-6">
            {validationError && (
              <div className="p-3.5 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-xs text-red-800">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                <span>{validationError}</span>
              </div>
            )}

            {/* STEP 1: Puppy / Litter Selection */}
            {step === 1 && (
              <div className="space-y-5 animate-in fade-in duration-150">
                <div>
                  <h2 className="text-xl font-serif font-bold text-[#2D1B11]">
                    Step 1: Choose Your Reservation Path
                  </h2>
                  <p className="text-xs text-[#6B5A4E] mt-1">
                    Reserve a currently available puppy ready now, or lock in priority pick on an upcoming planned spring/summer litter.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 p-1.5 bg-[#F2ECE3] rounded-lg">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectionType('specific-puppy');
                      syncReserveQuery({ type: null, litter: null, puppy: currentPuppy.slug });
                    }}
                    className={`py-2 px-3 text-xs sm:text-sm font-semibold rounded-md transition-all cursor-pointer ${
                      selectionType === 'specific-puppy'
                        ? 'bg-white text-[#2D1B11] shadow-xs'
                        : 'text-[#6B5A4E] hover:text-[#2D1B11]'
                    }`}
                  >
                    Reserve Available Puppy
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectionType('upcoming-litter');
                      syncReserveQuery({ type: 'waitlist', puppy: null, litter: currentLitter.id });
                    }}
                    className={`py-2 px-3 text-xs sm:text-sm font-semibold rounded-md transition-all cursor-pointer ${
                      selectionType === 'upcoming-litter'
                        ? 'bg-white text-[#2D1B11] shadow-xs'
                        : 'text-[#6B5A4E] hover:text-[#2D1B11]'
                    }`}
                  >
                    Join Upcoming Litter Waitlist
                  </button>
                </div>

                {selectionType === 'specific-puppy' && (
                  <div className="space-y-4">
                    <label className="text-xs font-semibold text-[#2D1B11] block">
                      Select Available Puppy:
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {PUPPIES_DATA.map((p) => {
                        const isSelected = selectedPuppyId === p.id;
                        const isAvailable = p.status === 'Available';

                        return (
                          <div
                            key={p.id}
                            onClick={() => {
                              if (isAvailable) {
                                setSelectedPuppyId(p.id);
                                syncReserveQuery({ type: null, puppy: p.slug, litter: null });
                              }
                            }}
                            className={`p-3 rounded-xl border transition-all flex items-center gap-3.5 ${
                              isSelected
                                ? 'border-[#2D1B11] bg-[#FAF8F5] ring-2 ring-[#2D1B11]/20 shadow-xs cursor-pointer'
                                : isAvailable
                                ? 'border-[#E8DFD3] bg-white hover:border-[#8B4513] cursor-pointer'
                                : 'border-[#E8DFD3] bg-stone-100 opacity-60 cursor-not-allowed'
                            }`}
                          >
                            <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-stone-200 shrink-0">
                              <Image
                                src={p.image}
                                alt={p.name}
                                fill
                                sizes="64px"
                                className="object-cover"
                                referrerPolicy="no-referrer"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between">
                                <span className="font-serif font-bold text-sm text-[#2D1B11] truncate">
                                  {p.name}
                                </span>
                                <span className="text-xs font-semibold text-[#2D1B11] tabular-nums">
                                  ${p.price.toLocaleString()}
                                </span>
                              </div>
                              <div className="text-[11px] text-[#7A6A5E] truncate">
                                {p.coatType} · {p.colorPattern}
                              </div>
                              <div className="text-[11px] text-[#8B4513]">
                                {isAvailable ? `Ready: ${p.readyDate}` : 'Already Reserved'}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {selectionType === 'upcoming-litter' && (
                  <div className="space-y-3">
                    <label className="text-xs font-semibold text-[#2D1B11] block">
                      Select Planned Whelping Pairing:
                    </label>
                    <div className="space-y-3">
                      {UPCOMING_LITTERS.map((lit) => {
                        const isSelected = selectedLitterId === lit.id;
                        return (
                          <div
                            key={lit.id}
                            onClick={() => {
                              setSelectedLitterId(lit.id);
                              syncReserveQuery({ type: 'waitlist', litter: lit.id, puppy: null });
                            }}
                            className={`p-4 rounded-xl border transition-all cursor-pointer ${
                              isSelected
                                ? 'border-[#2D1B11] bg-[#FAF8F5] ring-2 ring-[#2D1B11]/20 shadow-xs'
                                : 'border-[#E8DFD3] bg-white hover:border-[#8B4513]'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <h3 className="font-serif font-bold text-sm text-[#2D1B11]">
                                  {lit.title}
                                </h3>
                                <div className="text-xs text-[#8B4513] font-medium mt-0.5">
                                  {lit.pairing}
                                </div>
                              </div>
                              <div className="text-right">
                                <span className="text-xs font-semibold text-[#2D5A27] bg-[#EAF2E8] px-2 py-0.5 rounded">
                                  {lit.availableReservations} spots remaining
                                </span>
                              </div>
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-3 pt-3 border-t border-[#F2ECE3] text-[11px] text-[#6B5A4E]">
                              <div>
                                <span className="text-[#8C7B70]">Expected Whelping:</span>{' '}
                                <span className="font-medium text-[#2D1B11]">{lit.expectedDate}</span>
                              </div>
                              <div>
                                <span className="text-[#8C7B70]">Gotcha Date:</span>{' '}
                                <span className="font-medium text-[#2D1B11]">{lit.takeHomeDate}</span>
                              </div>
                              <div>
                                <span className="text-[#8C7B70]">Coat / Colors:</span>{' '}
                                <span className="font-medium text-[#2D1B11]">{lit.expectedColors}</span>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="p-3.5 bg-[#FAF8F5] border border-[#E8DFD3] rounded-lg text-xs flex items-center justify-between text-[#4A3B32]">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#2D5A27]" />
                    <span>
                      Deposit: <strong className="text-[#2D1B11]">$500.00 USD</strong> (Credited towards total balance)
                    </span>
                  </div>
                  <span className="text-[#8B4513] font-medium">100% Transferable</span>
                </div>
              </div>
            )}

            {/* STEP 2: Adopter Home Profile */}
            {step === 2 && (
              <div className="space-y-4 animate-in fade-in duration-150">
                <div>
                  <h2 className="text-xl font-serif font-bold text-[#2D1B11]">
                    Step 2: Adopter Home &amp; Lifestyle Profile
                  </h2>
                  <p className="text-xs text-[#6B5A4E] mt-1">
                    Our adoption council reviews each application to ensure lifelong well-being and temperament harmony.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="font-semibold text-[#2D1B11] block mb-1">Full Legal Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sarah Jenkins"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full min-h-[48px] px-3 py-2.5 bg-white border border-[#D8CEBE] rounded-md focus:border-[#8B4513] focus:outline-none text-sm text-[#2D1B11]"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-[#2D1B11] block mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="sarah@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full min-h-[48px] px-3 py-2.5 bg-white border border-[#D8CEBE] rounded-md focus:border-[#8B4513] focus:outline-none text-sm text-[#2D1B11]"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-[#2D1B11] block mb-1">Primary Phone Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="(512) 555-0192"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full min-h-[48px] px-3 py-2.5 bg-white border border-[#D8CEBE] rounded-md focus:border-[#8B4513] focus:outline-none text-sm text-[#2D1B11]"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-[#2D1B11] block mb-1">State of Residence *</label>
                    <select
                      value={formData.state}
                      onChange={(e) => {
                        const nextState = e.target.value;
                        const nextGroundAvailable = US_STATE_SHIPPING[nextState]?.groundAvailable !== false;
                        setFormData({
                          ...formData,
                          state: nextState,
                          transportMethod:
                            !nextGroundAvailable && formData.transportMethod === 'ground-vip'
                              ? 'flight-nanny'
                              : formData.transportMethod,
                        });
                      }}
                      className="w-full min-h-[48px] px-3 py-2.5 bg-white border border-[#D8CEBE] rounded-md focus:border-[#8B4513] focus:outline-none text-sm text-[#2D1B11]"
                    >
                      {Object.entries(US_STATE_SHIPPING).map(([code, data]) => (
                        <option key={code} value={code}>
                          {data.stateName} ({code})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="font-semibold text-[#2D1B11] block mb-1">Residence Type</label>
                    <select
                      value={formData.housingType}
                      onChange={(e) => setFormData({ ...formData, housingType: e.target.value })}
                      className="w-full px-3 py-2.5 bg-white border border-[#D8CEBE] rounded-md focus:border-[#8B4513] focus:outline-none text-[#2D1B11]"
                    >
                      <option>Single Family Home with Secure Fenced Yard</option>
                      <option>Apartment / Condo (Elevator / Pet-friendly)</option>
                      <option>Suburban Townhouse with Patio</option>
                      <option>Ranch / Country Acreage</option>
                    </select>
                  </div>

                  <div>
                    <label className="font-semibold text-[#2D1B11] block mb-1">Dachshund Experience</label>
                    <select
                      value={formData.experienceLevel}
                      onChange={(e) => setFormData({ ...formData, experienceLevel: e.target.value })}
                      className="w-full px-3 py-2.5 bg-white border border-[#D8CEBE] rounded-md focus:border-[#8B4513] focus:outline-none text-[#2D1B11]"
                    >
                      <option>Experienced Dachshund Parent</option>
                      <option>First-Time Dachshund (Experienced Dog Owner)</option>
                      <option>First-Time Dog Adopter</option>
                    </select>
                  </div>

                  <div>
                    <label className="font-semibold text-[#2D1B11] block mb-1">Daily Solitary Hours</label>
                    <select
                      value={formData.hoursAlone}
                      onChange={(e) => setFormData({ ...formData, hoursAlone: e.target.value })}
                      className="w-full px-3 py-2.5 bg-white border border-[#D8CEBE] rounded-md focus:border-[#8B4513] focus:outline-none text-[#2D1B11]"
                    >
                      <option>Work from home / 0 - 2 hours alone</option>
                      <option>2 - 4 hours alone</option>
                      <option>4 - 6 hours alone (with dog walker/care)</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: Safe Delivery Method */}
            {step === 3 && (
              <div className="space-y-4 animate-in fade-in duration-150">
                <div>
                  <h2 className="text-xl font-serif font-bold text-[#2D1B11]">
                    Step 3: Safe Transportation Preference
                  </h2>
                  <p className="text-xs text-[#6B5A4E] mt-1">
                    We guarantee 100% temperature-controlled, human-accompanied transit. We never place any puppy in commercial cargo holds.
                  </p>
                </div>

                <div className="space-y-3">
                  <div
                    onClick={() => setFormData({ ...formData, transportMethod: 'flight-nanny' })}
                    className={`p-4 rounded-xl border transition-all cursor-pointer ${
                      formData.transportMethod === 'flight-nanny'
                        ? 'border-[#2D1B11] bg-[#FAF8F5] ring-2 ring-[#2D1B11]/20 shadow-xs'
                        : 'border-[#E8DFD3] bg-white hover:border-[#8B4513]'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 bg-white rounded-lg border border-[#E8DFD3]">
                          <Plane className="w-5 h-5 text-[#8B4513]" />
                        </div>
                        <div>
                          <h3 className="font-serif font-bold text-sm text-[#2D1B11]">
                            White-Glove In-Cabin Flight Nanny (Recommended)
                          </h3>
                          <p className="text-xs text-[#5A493D]">
                            Dedicated certified pet flight attendant hand-carries puppy on lap inside commercial flight.
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="font-serif font-bold text-sm text-[#2D1B11] tabular-nums">
                          ${US_STATE_SHIPPING[formData.state]?.flightNannyEst || 450}
                        </span>
                        <span className="block text-[10px] text-[#7A6A5E]">Est. for {formData.state}</span>
                      </div>
                    </div>
                    <div className="mt-2.5 pt-2.5 border-t border-[#F2ECE3] text-[11px] text-[#6B5A4E] flex items-center justify-between">
                      <span>
                        Nearby Airport Hubs: {US_STATE_SHIPPING[formData.state]?.hubAirports.join(', ') || 'Local Major Airport'}
                      </span>
                      <span className="text-[#2D5A27] font-medium">Flight Nanny Insured</span>
                    </div>
                  </div>

                  {US_STATE_SHIPPING[formData.state]?.groundAvailable !== false && (
                    <div
                      onClick={() => setFormData({ ...formData, transportMethod: 'ground-vip' })}
                      className={`p-4 rounded-xl border transition-all cursor-pointer ${
                        formData.transportMethod === 'ground-vip'
                          ? 'border-[#2D1B11] bg-[#FAF8F5] ring-2 ring-[#2D1B11]/20 shadow-xs'
                          : 'border-[#E8DFD3] bg-white hover:border-[#8B4513]'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="p-2.5 bg-white rounded-lg border border-[#E8DFD3]">
                            <Home className="w-5 h-5 text-[#2D5A27]" />
                          </div>
                          <div>
                            <h3 className="font-serif font-bold text-sm text-[#2D1B11]">
                              Climate-Controlled Private Ground Transport
                            </h3>
                            <p className="text-xs text-[#5A493D]">
                              Door-to-door delivery with rest stops every 3 hours and sanitization protocols.
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="font-serif font-bold text-sm text-[#2D1B11] tabular-nums">
                            ${US_STATE_SHIPPING[formData.state]?.groundVipEst || 580}
                          </span>
                          <span className="block text-[10px] text-[#7A6A5E]">Doorstep Service</span>
                        </div>
                      </div>
                    </div>
                  )}

                  <div
                    onClick={() => setFormData({ ...formData, transportMethod: 'estate-pickup' })}
                    className={`p-4 rounded-xl border transition-all cursor-pointer ${
                      formData.transportMethod === 'estate-pickup'
                        ? 'border-[#2D1B11] bg-[#FAF8F5] ring-2 ring-[#2D1B11]/20 shadow-xs'
                        : 'border-[#E8DFD3] bg-white hover:border-[#8B4513]'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 bg-white rounded-lg border border-[#E8DFD3]">
                          <CheckCircle2 className="w-5 h-5 text-[#C5A059]" />
                        </div>
                        <div>
                          <h3 className="font-serif font-bold text-sm text-[#2D1B11]">
                            Estate VIP Visit &amp; Pickup (Texas Hill Country or Ohio)
                          </h3>
                          <p className="text-xs text-[#5A493D]">
                            Includes a 45-minute private estate tour, parent meet-and-greet, and handover ceremony.
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="font-serif font-bold text-sm text-[#2D1B11] tabular-nums">
                          $150 - $250
                        </span>
                        <span className="block text-[10px] text-[#7A6A5E]">VIP Estate Handover</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 4: Terms & Deposit Payment */}
            {step === 4 && (
              <div className="space-y-4 animate-in fade-in duration-150">
                <div>
                  <h2 className="text-xl font-serif font-bold text-[#2D1B11]">
                    Step 4: Deposit Terms &amp; Secure Payment
                  </h2>
                  <p className="text-xs text-[#6B5A4E] mt-1">
                    Your $500 reservation deposit confirms your placement and is 100% applied toward your final balance.
                  </p>
                </div>

                <div className="p-4 bg-[#FAF8F5] rounded-xl border border-[#E8DFD3] space-y-2 text-xs">
                  <div className="flex justify-between text-[#5A493D]">
                    <span>
                      Selected Adoption: {selectionType === 'specific-puppy' ? currentPuppy.name : currentLitter.title}
                    </span>
                    <span className="font-medium text-[#2D1B11] tabular-nums">
                      ${totalPuppyPrice.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#5A493D]">
                    <span>
                      Transport ({formData.transportMethod === 'estate-pickup' ? 'Estate VIP Pickup ($150–$250)' : 'Certified Courier'}):
                    </span>
                    <span className="font-medium text-[#2D1B11] tabular-nums">
                      ${shippingEstimate.toLocaleString()}
                    </span>
                  </div>
                  <div className="border-t border-[#E8DFD3] pt-2 flex justify-between font-semibold text-sm text-[#2D1B11]">
                    <span>Due Today (Deposit to Reserve):</span>
                    <span className="text-[#8B4513] text-base tabular-nums">$500.00 USD</span>
                  </div>
                  <div className="text-[11px] text-[#7A6A5E] flex justify-between">
                    <span>Balance Due upon Placement:</span>
                    <span className="tabular-nums">
                      ${(remainingBalance + shippingEstimate).toLocaleString()} USD
                    </span>
                  </div>
                </div>

                <div className="p-4 bg-[#FAF8F5] border border-[#E8DFD3] rounded-lg text-xs space-y-2 text-[#4A3B32]">
                  <div className="font-semibold text-[#2D1B11]">Official Deposit Agreement Terms:</div>
                  <ul className="list-disc pl-4 space-y-1 text-[#6B5A4E] text-[11px] leading-relaxed">
                    <li>
                      <strong>Balance Due:</strong> The remaining balance is payable via certified funds or wire prior to flight nanny departure or upon estate pickup.
                    </li>
                    <li>
                      <strong>Health Guarantee:</strong> Every puppy is backed by a written 10-year genetic health guarantee for spinal (IVDD) and hereditary conditions.
                    </li>
                    <li>
                      <strong>Transferability:</strong> If your circumstances change or an unexpected whelping outcome occurs, deposits may be transferred to any future litter for up to 24 months.
                    </li>
                  </ul>

                  <label className="flex items-start gap-2 pt-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.agreementAccepted}
                      onChange={(e) => setFormData({ ...formData, agreementAccepted: e.target.checked })}
                      className="mt-0.5 rounded border-[#D8CEBE] text-[#2D1B11] focus:ring-[#8B4513]"
                    />
                    <span className="text-xs font-semibold text-[#2D1B11]">
                      I agree to the Royal Crown adoption terms, spay/neuter companion covenant, and 10-year warranty conditions.
                    </span>
                  </label>
                </div>

                <div className="p-4 sm:p-5 bg-white rounded-xl border border-[#E8DFD3] space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#2D1B11]">
                    <span>Select Preferred Deposit Payment Method</span>
                    <span className="text-[#2D5A27] flex items-center gap-1 text-[11px]">
                      <Lock className="w-3 h-3" /> Secure Reservation Request
                    </span>
                  </div>

                  {/* 4 Payment Method Options */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {PAYMENT_METHODS.map((method) => {
                      const isSelected = formData.paymentMethod === method.id;
                      const IconComponent =
                        method.id === 'credit-card'
                          ? CreditCard
                          : method.id === 'chime'
                          ? Wallet
                          : method.id === 'apple-pay'
                          ? Smartphone
                          : Landmark;

                      return (
                        <button
                          key={method.id}
                          type="button"
                          onClick={() =>
                            setFormData({ ...formData, paymentMethod: method.id })
                          }
                          aria-pressed={isSelected}
                          className={`min-h-[56px] p-3.5 rounded-xl border text-left flex items-center gap-3 transition-all cursor-pointer ${
                            isSelected
                              ? 'border-[#2D1B11] bg-[#FAF8F5] ring-2 ring-[#2D1B11]/20 shadow-xs'
                              : 'border-[#E8DFD3] bg-white hover:border-[#8B4513]'
                          }`}
                        >
                          <div className="p-2 rounded-lg bg-[#F5EFE6] border border-[#E8DFD3] shrink-0">
                            <IconComponent className="w-4 h-4 text-[#8B4513]" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-serif font-bold text-[#2D1B11]">
                              {method.label}
                            </div>
                            <div className="text-[11px] text-[#7A6A5E] truncate">
                              {method.subtitle}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {formData.paymentMethod === 'credit-card' ? (
                    <div className="grid grid-cols-2 gap-3 text-xs pt-2 border-t border-[#F2ECE3]">
                      <div className="col-span-2">
                        <label className="text-[#6B5A4E] block mb-1">Name on Card</label>
                        <input
                          type="text"
                          placeholder="e.g. Sarah Jenkins"
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          className="w-full min-h-[48px] px-3 py-2 bg-white border border-[#D8CEBE] rounded-md focus:border-[#8B4513] focus:outline-none text-[#2D1B11]"
                        />
                      </div>
                      <div className="col-span-2">
                        <label className="text-[#6B5A4E] block mb-1">Card Number</label>
                        <input
                          type="text"
                          value={formData.cardNumber}
                          onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                          className="w-full min-h-[48px] px-3 py-2 bg-white border border-[#D8CEBE] rounded-md focus:border-[#8B4513] focus:outline-none text-[#2D1B11] font-mono"
                        />
                      </div>
                      <div>
                        <label className="text-[#6B5A4E] block mb-1">Expires (MM/YY)</label>
                        <input
                          type="text"
                          value={formData.cardExpiry}
                          onChange={(e) => setFormData({ ...formData, cardExpiry: e.target.value })}
                          className="w-full min-h-[48px] px-3 py-2 bg-white border border-[#D8CEBE] rounded-md focus:border-[#8B4513] focus:outline-none text-[#2D1B11] font-mono"
                        />
                      </div>
                      <div>
                        <label className="text-[#6B5A4E] block mb-1">Security Code (CVC)</label>
                        <input
                          type="text"
                          value={formData.cardCvc}
                          onChange={(e) => setFormData({ ...formData, cardCvc: e.target.value })}
                          className="w-full min-h-[48px] px-3 py-2 bg-white border border-[#D8CEBE] rounded-md focus:border-[#8B4513] focus:outline-none text-[#2D1B11] font-mono"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 bg-[#FAF8F5] border border-[#E8DFD3] rounded-lg text-xs text-[#4A3B32] space-y-1.5">
                      <div className="font-semibold text-[#2D1B11]">
                        {PAYMENT_METHODS.find((m) => m.id === formData.paymentMethod)?.label} Selected — No Payment Details Needed Here
                      </div>
                      <p className="text-[11px] text-[#6B5A4E] leading-relaxed">
                        Submit your reservation request below without entering account or payment credentials. Our adoption concierge will email direct{' '}
                        {PAYMENT_METHODS.find((m) => m.id === formData.paymentMethod)?.label} deposit instructions from{' '}
                        <span className="font-medium text-[#2D1B11]">concierge@royalcrowndachshund.com</span> once your puppy hold is confirmed.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* STEP 5: Confirmation & Receipt */}
            {step === 5 && (
              <div className="space-y-6 text-center py-4 animate-in zoom-in-95 duration-200">
                <div className="w-16 h-16 bg-[#EAF2E8] text-[#2D5A27] rounded-full flex items-center justify-center mx-auto shadow-sm">
                  <CheckCircle2 className="w-9 h-9" />
                </div>

                <div>
                  <span className="text-xs uppercase tracking-wider font-semibold text-[#8B4513]">
                    Reservation Confirmed · Reference #{confirmationId}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#2D1B11] mt-1">
                    Congratulations, {formData.fullName || 'Adopter'}!
                  </h2>
                  <p className="text-xs sm:text-sm text-[#5A493D] max-w-md mx-auto mt-2">
                    Your $500 reservation deposit for{' '}
                    <strong className="text-[#2D1B11]">
                      {selectionType === 'specific-puppy' ? currentPuppy.name : currentLitter.title}
                    </strong>{' '}
                    has been officially recorded. A formal adoption confirmation email has been dispatched to {formData.email || 'your email'}.
                  </p>
                </div>

                <div className="max-w-md mx-auto p-5 bg-[#FAF8F5] border border-[#E0D3C1] rounded-xl text-left text-xs space-y-3 shadow-xs">
                  <div className="flex justify-between border-b border-[#E8DFD3] pb-2 font-serif font-bold text-sm text-[#2D1B11]">
                    <span>Royal Crown Dachshunds</span>
                    <span>Deposit Receipt</span>
                  </div>
                  <div className="flex justify-between text-[#6B5A4E]">
                    <span>Adopter:</span>
                    <span className="font-medium text-[#2D1B11]">{formData.fullName}</span>
                  </div>
                  <div className="flex justify-between text-[#6B5A4E]">
                    <span>Reserved Puppy/Litter:</span>
                    <span className="font-medium text-[#2D1B11]">
                      {selectionType === 'specific-puppy' ? currentPuppy.name : currentLitter.title}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#6B5A4E]">
                    <span>Delivery Method:</span>
                    <span className="font-medium text-[#2D1B11]">
                      {formData.transportMethod === 'flight-nanny'
                        ? 'In-Cabin Flight Nanny'
                        : formData.transportMethod === 'ground-vip'
                        ? 'Climate Ground Courier'
                        : 'Estate Pickup'}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#6B5A4E]">
                    <span>Payment Method:</span>
                    <span className="font-medium text-[#2D1B11]">
                      {PAYMENT_METHODS.find((m) => m.id === formData.paymentMethod)?.label || 'Credit / Debit Card'}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#6B5A4E]">
                    <span>Reservation Deposit:</span>
                    <span className="font-bold text-[#2D5A27] tabular-nums">$500.00 USD</span>
                  </div>
                  <div className="flex justify-between text-[#6B5A4E]">
                    <span>Remaining Due:</span>
                    <span className="font-medium text-[#2D1B11] tabular-nums">
                      ${(remainingBalance + shippingEstimate).toLocaleString()} USD
                    </span>
                  </div>
                  <div className="pt-2 border-t border-[#E8DFD3] text-[11px] text-[#7A6A5E]">
                    Our adoption coordinator (Sarah or Marcus) will telephone you within 24 hours to schedule your personal 4K video meet-and-greet!
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="w-full sm:w-auto min-h-[48px] px-5 py-2.5 bg-white border border-[#D8CEBE] hover:bg-[#F2ECE3] text-[#2D1B11] text-xs font-semibold rounded-md flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <Printer className="w-4 h-4" />
                    Print Reservation Voucher
                  </button>
                  <Link
                    href="/"
                    className="w-full sm:w-auto min-h-[48px] px-6 py-2.5 bg-[#2D1B11] hover:bg-[#4A2E1B] text-white text-xs font-semibold rounded-md shadow-xs transition-colors flex items-center justify-center text-center"
                  >
                    Return to Homepage
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Footer Navigation */}
          {step < 5 && (
            <div className="p-4 sm:p-6 bg-[#F5EFE6] border-t border-[#E8DFD3] flex items-center justify-between gap-3">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={handleBack}
                  className="min-h-[48px] px-4 py-2 text-xs font-semibold text-[#5A493D] hover:text-[#2D1B11] bg-white border border-[#D8CEBE] rounded-md flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Back
                </button>
              ) : (
                <Link
                  href="/puppies"
                  className="min-h-[48px] px-4 py-2 text-xs font-semibold text-[#5A493D] hover:text-[#2D1B11] bg-white border border-[#D8CEBE] rounded-md flex items-center justify-center transition-colors"
                >
                  Back to Puppies
                </Link>
              )}

              <button
                type="button"
                onClick={handleNext}
                disabled={isSubmitting}
                className="min-h-[48px] px-6 py-2.5 bg-[#2D1B11] hover:bg-[#4A2E1B] text-white text-xs sm:text-sm font-semibold rounded-md shadow-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                {isSubmitting ? (
                  <span>Processing Deposit...</span>
                ) : step === 4 ? (
                  <>
                    <span>Confirm $500 Deposit</span>
                    <Lock className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    <span>Continue to Step {step + 1}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
