'use client';

import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { LOCAL_SHIPPING_ORIGIN, US_STATE_SHIPPING } from '@/lib/puppyData';
import { Plane, ShieldCheck, Thermometer, Heart, Clock, CheckCircle2, MapPin } from 'lucide-react';

export default function ShippingPolicy() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const stateParam = searchParams.get('state');
  const selectedState = stateParam && US_STATE_SHIPPING[stateParam] ? stateParam : 'NY';

  const activeShippingData = US_STATE_SHIPPING[selectedState] || US_STATE_SHIPPING['TX'];

  const handleStateChange = (nextState: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('state', nextState);
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <section id="shipping" className="py-12 sm:py-16 bg-[#FAF8F5] border-b border-[#E8DFD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#8B4513] mb-2">
            <span>Nationwide USA Safe Transport</span>
            <span aria-hidden="true">·</span>
            <span>Zero Cargo Policy</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#2D1B11] text-balance">
            White-Glove Safe Delivery Across All 50 States
          </h1>
          <p className="text-sm sm:text-base text-[#5A493D] mt-3 leading-relaxed">
            Every puppy travels as a priority passenger inside the temperature-controlled aircraft cabin, nestled safely at the feet of our certified canine flight nanny. We hold a strict zero-cargo policy.
          </p>
        </div>

        {/* 3 Main Transport Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-14">
          <div className="bg-white p-6 sm:p-8 rounded-xl border border-[#E8DFD3] flex flex-col justify-between space-y-4 hover:shadow-md transition-shadow">
            <div className="space-y-3">
              <div className="p-3 bg-[#FAF8F5] w-fit rounded-lg border border-[#E8DFD3]">
                <Plane className="w-6 h-6 text-[#8B4513]" />
              </div>
              <h2 className="font-serif font-bold text-xl text-[#2D1B11]">
                In-Cabin Flight Nanny
              </h2>
              <p className="text-xs sm:text-sm text-[#5A493D] leading-relaxed">
                Our licensed flight nanny stays with your puppy every second of the journey. Hand-carried through TSA, pampered during flight, and delivered into your arms at your nearest major airport terminal.
              </p>
            </div>
            <div className="pt-4 border-t border-[#F2ECE3] text-xs text-[#6B5A4E] space-y-1.5">
              <div className="flex items-center justify-between font-medium">
                <span>Avg. Rate:</span>
                <span className="text-[#2D1B11] font-bold tabular-nums">$420 - $510</span>
              </div>
              <div className="text-[11px] text-[#2D5A27] flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> 100% In-Cabin · No Cargo Ever
              </div>
            </div>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-xl border border-[#E8DFD3] flex flex-col justify-between space-y-4 hover:shadow-md transition-shadow">
            <div className="space-y-3">
              <div className="p-3 bg-[#FAF8F5] w-fit rounded-lg border border-[#E8DFD3]">
                <ShieldCheck className="w-6 h-6 text-[#2D5A27]" />
              </div>
              <h2 className="font-serif font-bold text-xl text-[#2D1B11]">
                Climate Ground Courier
              </h2>
              <p className="text-xs sm:text-sm text-[#5A493D] leading-relaxed">
                Dedicated Mercedes Sprinter transport with dual climate control, sterile resting kennels, GPS location sharing, and exercise stops every 3 hours with sanitized turf pads.
              </p>
            </div>
            <div className="pt-4 border-t border-[#F2ECE3] text-xs text-[#6B5A4E] space-y-1.5">
              <div className="flex items-center justify-between font-medium">
                <span>Avg. Rate:</span>
                <span className="text-[#2D1B11] font-bold tabular-nums">$480 - $690</span>
              </div>
              <div className="text-[11px] text-[#2D5A27] flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Door-to-Door Delivery Available
              </div>
            </div>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-xl border border-[#E8DFD3] flex flex-col justify-between space-y-4 hover:shadow-md transition-shadow">
            <div className="space-y-3">
              <div className="p-3 bg-[#FAF8F5] w-fit rounded-lg border border-[#E8DFD3]">
                <Heart className="w-6 h-6 text-[#C5A059]" />
              </div>
              <h2 className="font-serif font-bold text-xl text-[#2D1B11]">
                Estate VIP Visit &amp; Pickup
              </h2>
              <p className="text-xs sm:text-sm text-[#5A493D] leading-relaxed">
                Visit our Texas Hill Country ranch or our Ohio Valley facility. Meet the parents, tour the puppy socialization grounds, and enjoy a private 1-on-1 puppy care consultation.
              </p>
            </div>
            <div className="pt-4 border-t border-[#F2ECE3] text-xs text-[#6B5A4E] space-y-1.5">
              <div className="flex items-center justify-between font-medium">
                <span>Cost:</span>
                <span className="text-[#2D1B11] font-bold tabular-nums">$150 - $250</span>
              </div>
              <div className="text-[11px] text-[#8B4513] flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Austin or Columbus Airport Meetup
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Delivery Estimator by US State */}
        <div className="bg-[#F5EFE6] border border-[#E0D3C1] rounded-2xl p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="text-xs tracking-wider font-semibold text-[#8B4513]">
                Interactive Transport Cost &amp; Route Estimator
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#2D1B11]">
                Check Delivery to Your State
              </h3>
              <p className="text-xs sm:text-sm text-[#5A493D] leading-relaxed">
                We ship nationwide to all 50 US states directly from our local estate address. Select your state to view estimated transit durations, nearby airport hubs, and verified delivery rates.
              </p>

              <div className="flex items-start gap-2 text-xs text-[#5A493D] bg-white/80 px-3.5 py-2.5 rounded-lg border border-[#E0D3C1]">
                <MapPin className="w-4 h-4 text-[#8B4513] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-[#2D1B11] block">Ships Locally From:</span>
                  <span>{LOCAL_SHIPPING_ORIGIN}</span>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#2D1B11] block mb-1.5">
                  Select Your US State (All 50 States + D.C.):
                </label>
                <select
                  value={selectedState}
                  onChange={(e) => handleStateChange(e.target.value)}
                  className="w-full min-h-[48px] px-4 py-2.5 bg-white border border-[#D8CEBE] rounded-md text-sm font-medium text-[#2D1B11] focus:outline-none focus:border-[#8B4513]"
                >
                  {Object.entries(US_STATE_SHIPPING).map(([code, item]) => (
                    <option key={code} value={code}>
                      {item.stateName} ({code})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white p-6 sm:p-7 rounded-xl border border-[#E8DFD3] shadow-xs space-y-4">
              <div className="flex items-baseline justify-between border-b border-[#F2ECE3] pb-3">
                <div>
                  <h4 className="font-serif font-bold text-lg text-[#2D1B11]">
                    {activeShippingData.stateName} Delivery Estimate
                  </h4>
                  <div className="text-xs text-[#7A6A5E]">
                    Dispatched from {LOCAL_SHIPPING_ORIGIN} · {activeShippingData.stateCode}
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-serif font-bold text-xl text-[#2D1B11] tabular-nums">
                    ${activeShippingData.flightNannyEst}
                  </span>
                  <span className="block text-[10px] text-[#7A6A5E]">All-Inclusive Flight Nanny</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-[#7A6A5E] block mb-0.5">Primary Airport Hubs:</span>
                  <span className="font-semibold text-[#2D1B11]">
                    {activeShippingData.hubAirports.join(', ')}
                  </span>
                </div>

                <div>
                  <span className="text-[#7A6A5E] block mb-0.5">Flight Duration:</span>
                  <span className="font-semibold text-[#2D1B11]">
                    {activeShippingData.flightDurationEst}
                  </span>
                </div>

                <div>
                  <span className="text-[#7A6A5E] block mb-0.5">VIP Ground Courier:</span>
                  <span className="font-semibold text-[#2D1B11] tabular-nums">
                    {activeShippingData.groundAvailable === false
                      ? 'In-Cabin Flight Nanny Only'
                      : `$${activeShippingData.groundVipEst} (Door-to-door)`}
                  </span>
                </div>

                <div>
                  <span className="text-[#7A6A5E] block mb-0.5">Cabin Accommodation:</span>
                  <span className="font-semibold text-[#2D5A27]">
                    Soft-sided Sherpa carrier with fleece lining
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href={`/reserve?state=${activeShippingData.stateCode}`}
                  className="min-h-[48px] flex items-center justify-center w-full py-3 px-4 bg-[#2D1B11] hover:bg-[#4A2E1B] text-white text-xs sm:text-sm font-semibold rounded-md shadow-xs transition-colors text-center"
                >
                  Proceed with {activeShippingData.stateName} Flight Nanny Reservation
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Travel Safety Standards Checklist */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-[#5A493D]">
          <div className="flex items-start gap-3 p-4 bg-white rounded-lg border border-[#E8DFD3]">
            <Thermometer className="w-5 h-5 text-[#8B4513] shrink-0 mt-0.5" />
            <div>
              <strong className="text-[#2D1B11] block mb-0.5">Constant Temperature Regulation</strong>
              Passenger cabin maintains optimal 68°F–72°F environment with zero tarmac exposure.
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 bg-white rounded-lg border border-[#E8DFD3]">
            <Clock className="w-5 h-5 text-[#2D5A27] shrink-0 mt-0.5" />
            <div>
              <strong className="text-[#2D1B11] block mb-0.5">Real-Time GPS &amp; SMS Check-Ins</strong>
              You receive photos at boarding, mid-flight updates, and terminal meeting coordination.
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 bg-white rounded-lg border border-[#E8DFD3]">
            <ShieldCheck className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
            <div>
              <strong className="text-[#2D1B11] block mb-0.5">USDA Licensed Handlers</strong>
              All transport staff are bonded, insured, and certified in pet CPR and first aid.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
