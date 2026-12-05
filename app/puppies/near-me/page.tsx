import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Plane, ShieldCheck, ArrowRight, Check } from 'lucide-react';
import PageBreadcrumb from '@/components/PageBreadcrumb';
import {
  LOCAL_SHIPPING_ORIGIN,
  PUPPIES_DATA,
  US_STATE_SHIPPING,
} from '@/lib/puppyData';
import { COAT_SILO_PAGES } from '@/lib/seoData';

const siteUrl = process.env.APP_URL || 'https://royalcrowndachshunds.com';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Dachshund Puppies for Sale Near Me | All 50 US States',
  description:
    'Find AKC mini dachshund puppies for sale near you. Estate VIP pickup in TX & OH ($150-$250) or hand-delivered via in-cabin flight nanny to all 50 states.',
  alternates: {
    canonical: '/puppies/near-me',
  },
  openGraph: {
    url: '/puppies/near-me',
    title: 'Dachshund Puppies for Sale Near Me | All 50 US States',
    description:
      'Health-tested miniature dachshund puppies for sale near you with in-person pickup in Texas & Ohio or white-glove delivery across all 50 US states.',
    images: [{ url: '/images/estate.jpg', alt: 'Royal Crown Dachshunds Texas & Ohio Estates' }],
  },
};

const PRIORITY_REGIONS = [
  {
    code: 'TX',
    title: 'Texas (Fredericksburg HQ · Austin · Dallas · Houston)',
    note: 'Home Estate VIP Pickup ($150 - $250) or direct delivery across Central Texas.',
  },
  {
    code: 'OH',
    title: 'Ohio (Wooster Branch · Columbus · Cleveland · Cincinnati)',
    note: 'Midwest Estate VIP Pickup ($150 - $250) serving OH, PA, MI & KY families.',
  },
  {
    code: 'FL',
    title: 'Florida (Miami · Orlando · Tampa · Jacksonville)',
    note: '2.5–3.5 hr direct passenger-cabin nanny flights into MCO, MIA, TPA & FLL.',
  },
  {
    code: 'CA',
    title: 'California (Los Angeles · San Francisco · San Diego)',
    note: 'Non-stop in-cabin flights into LAX, SFO, SAN & SMF with airport terminal handoff.',
  },
  {
    code: 'NY',
    title: 'New York & Tri-State (NYC · NJ · Connecticut)',
    note: 'Direct passenger-cabin flights to JFK, LGA & EWR for smooth East Coast arrival.',
  },
  {
    code: 'NC',
    title: 'Southeast (North Carolina · Georgia · Tennessee)',
    note: 'Short 2.0–3.0 hr flights to CLT, RDU, ATL & BNA or climate-controlled Sprinter van.',
  },
];

export default function PuppiesNearMePage() {
  const allStates = Object.values(US_STATE_SHIPPING).sort((a, b) =>
    a.stateName.localeCompare(b.stateName)
  );
  const availablePuppies = PUPPIES_DATA.filter((p) => p.status === 'Available').slice(0, 3);

  const localServiceJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LocalBusiness',
        name: 'Royal Crown Dachshunds USA',
        url: `${siteUrl}/puppies/near-me`,
        telephone: '+1-800-555-3694',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '4820 Royal Crown Way',
          addressLocality: 'Fredericksburg',
          addressRegion: 'TX',
          postalCode: '78624',
          addressCountry: 'US',
        },
        areaServed: {
          '@type': 'Country',
          name: 'United States',
        },
      },
      {
        '@type': 'Service',
        serviceType: 'Nationwide In-Cabin Flight Nanny & Estate VIP Puppy Pickup',
        provider: {
          '@type': 'Organization',
          name: 'Royal Crown Dachshunds USA',
          url: siteUrl,
        },
        areaServed: 'US',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Available Puppies', item: `${siteUrl}/puppies` },
          { '@type': 'ListItem', position: 3, name: 'Puppies Near Me (50 States)', item: `${siteUrl}/puppies/near-me` },
        ],
      },
    ],
  };

  return (
    <div className="bg-[#FAF8F5]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localServiceJsonLd) }}
      />
      <PageBreadcrumb
        items={[
          { label: 'Available Puppies', href: '/puppies' },
          { label: 'Puppies Near Me (All 50 States)' },
        ]}
      />

      {/* Hero Section */}
      <section className="py-12 sm:py-16 border-b border-[#E8DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="text-xs font-semibold tracking-wider text-[#8B4513]">
              Texas Hill Country HQ · Ohio Valley Branch · All 50 US States
            </div>
            <h1 className="text-3xl sm:text-5xl font-serif font-bold text-[#2D1B11] text-balance leading-tight">
              Dachshund Puppies for Sale Near Me — Nationwide Delivery &amp; Estate Pickup
            </h1>
            <p className="text-sm sm:text-base text-[#5A493D] leading-relaxed max-w-2xl">
              Searching for reputable miniature dachshund breeders near me? We welcome scheduled{' '}
              <strong className="text-[#2D1B11]">Estate VIP Visits &amp; Pickup ($150 - $250)</strong>{' '}
              at our local Fredericksburg, Texas origin ({LOCAL_SHIPPING_ORIGIN}) and Wooster, Ohio branch—or hand-deliver your puppy inside an airline passenger cabin to any major airport across all 50 US states.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/puppies"
                className="min-h-[48px] px-6 py-3 bg-[#2D1B11] hover:bg-[#4A2E1B] text-white text-xs sm:text-sm font-semibold rounded-md inline-flex items-center justify-center transition-colors"
              >
                Browse Available Puppies
              </Link>
              <Link
                href="/shipping"
                className="min-h-[48px] px-5 py-3 bg-white hover:bg-[#F5EFE6] text-[#2D1B11] border border-[#D8CEBE] text-xs sm:text-sm font-semibold rounded-md inline-flex items-center justify-center transition-colors"
              >
                Interactive State Rate Calculator
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#E0D3C1] shadow-md bg-[#F5EFE6]">
              <Image
                src="/images/estate.jpg"
                alt="Royal Crown Dachshunds Texas Hill Country Breeding Estate"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-center"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Regional Hubs */}
      <section className="py-12 sm:py-16 bg-[#F5EFE6] border-b border-[#E0D3C1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#2D1B11]">
              Major US States &amp; Local Pickup Hubs Served Weekly
            </h2>
            <p className="text-xs sm:text-sm text-[#5A493D]">
              Whether you live near Austin, Columbus, Phoenix, Denver, Charlotte, or Minneapolis, we verify interstate health certificates through our{' '}
              <a
                href="https://www.aphis.usda.gov/pet-travel"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#8B4513] font-semibold underline underline-offset-4"
              >
                USDA APHIS Pet Travel Standards
              </a>{' '}
              before every departure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRIORITY_REGIONS.map((region) => {
              const stateQuote = US_STATE_SHIPPING[region.code];
              return (
                <div
                  key={region.code}
                  className="bg-white rounded-xl border border-[#E8DFD3] p-6 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#8B4513]">
                      <MapPin className="w-4 h-4 shrink-0" />
                      <span>Flight Nanny Est: ${stateQuote?.flightNannyEst}</span>
                    </div>
                    <h3 className="font-serif font-bold text-lg text-[#2D1B11]">
                      {region.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5A493D] leading-relaxed">
                      {region.note}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#F2ECE3] flex items-center justify-between text-xs font-semibold">
                    <Link
                      href={`/shipping?state=${region.code}`}
                      className="min-h-[48px] inline-flex items-center text-[#8B4513] hover:text-[#2D1B11]"
                    >
                      View {stateQuote?.stateName.split(' ')[0]} Rates →
                    </Link>
                    <Link
                      href={`/reserve?state=${region.code}`}
                      className="min-h-[48px] inline-flex items-center text-[#2D1B11] hover:text-[#8B4513]"
                    >
                      Reserve Puppy
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Complete 50-State + DC Index */}
      <section className="py-12 sm:py-16 border-b border-[#E8DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#2D1B11]">
                Mini Dachshund Delivery to All 50 US States &amp; Washington, D.C.
              </h2>
              <p className="text-xs sm:text-sm text-[#5A493D] mt-1">
                Select any state below to pre-load in-cabin nanny pricing, hub airports, and direct ground transport options from Texas.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#2D5A27]">
              <Plane className="w-4 h-4" />
              <span>100% Zero-Cargo Passenger Cabin Guarantee</span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
            {allStates.map((st) => (
              <Link
                key={st.stateCode}
                href={`/shipping?state=${st.stateCode}`}
                className="min-h-[48px] px-3 py-2 bg-white hover:bg-[#F5EFE6] border border-[#E8DFD3] rounded-lg flex flex-col justify-center transition-colors"
              >
                <span className="text-xs font-semibold text-[#2D1B11] truncate">
                  {st.stateName.replace(' (Home State)', '').replace(' (Branch Facility)', '')}
                </span>
                <span className="text-[11px] text-[#8B4513] tabular-nums">
                  From ${st.flightNannyEst}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Puppies & Coat Silo Links */}
      <section className="py-12 sm:py-16 bg-[#F5EFE6] border-b border-[#E0D3C1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#2D1B11]">
                Available Dachshund Puppies Ready for US Placement
              </h2>
              <p className="text-xs sm:text-sm text-[#5A493D] mt-1">
                Explore individual puppies ready to travel or filter by{' '}
                <Link href="/coats" className="text-[#8B4513] font-semibold underline underline-offset-4">
                  coat and color lineage
                </Link>
                .
              </p>
            </div>
            <Link
              href="/puppies"
              className="min-h-[48px] inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#2D1B11] hover:text-[#8B4513]"
            >
              <span>View All {PUPPIES_DATA.length} Puppies</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {availablePuppies.map((puppy) => (
              <article
                key={puppy.id}
                className="bg-white rounded-xl border border-[#E8DFD3] overflow-hidden flex flex-col"
              >
                <Link href={`/puppies/${puppy.slug}`} className="relative aspect-[4/3] bg-[#F5EFE6] block">
                  <Image
                    src={puppy.image}
                    alt={`${puppy.name} - ${puppy.size} ${puppy.coatType} ${puppy.colorPattern} Dachshund`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-center"
                    referrerPolicy="no-referrer"
                  />
                </Link>
                <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-baseline justify-between">
                      <h3 className="font-serif font-bold text-xl text-[#2D1B11]">{puppy.name}</h3>
                      <span className="font-serif font-bold text-lg text-[#2D1B11] tabular-nums">
                        ${puppy.price.toLocaleString()}
                      </span>
                    </div>
                    <p className="text-xs text-[#8B4513] font-medium mt-0.5">
                      {puppy.size} {puppy.coatType} · {puppy.colorPattern}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] text-[#2D5A27] font-medium">
                    <Check className="w-3.5 h-3.5" />
                    <span>IVDD &amp; PRA Screened · Ready {puppy.readyDate}</span>
                  </div>
                  <Link
                    href={`/puppies/${puppy.slug}`}
                    className="min-h-[48px] w-full py-2.5 bg-[#2D1B11] hover:bg-[#4A2E1B] text-white text-xs font-semibold rounded-md flex items-center justify-center transition-colors"
                  >
                    View Dossier &amp; Reserve
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="pt-4 border-t border-[#E0D3C1] flex flex-wrap gap-3 items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-[#5A493D]">
              <ShieldCheck className="w-4 h-4 text-[#2D5A27]" />
              <span>Looking for a specific coat variety?</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {COAT_SILO_PAGES.slice(0, 4).map((c) => (
                <Link
                  key={c.slug}
                  href={`/coats/${c.slug}`}
                  className="min-h-[48px] px-4 py-2 bg-white hover:bg-[#FAF8F5] border border-[#D8CEBE] rounded-md text-xs font-semibold text-[#2D1B11] inline-flex items-center transition-colors"
                >
                  {c.h1.replace(' Dachshund Puppies for Sale', '')}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
