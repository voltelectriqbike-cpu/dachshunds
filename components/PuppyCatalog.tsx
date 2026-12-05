'use client';

import { useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { PUPPIES_DATA } from '@/lib/puppyData';
import { Search, ArrowUpDown, Check } from 'lucide-react';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name';

export default function PuppyCatalog() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const coatFilter = searchParams.get('coat') || 'All';
  const colorFilter = searchParams.get('color') || 'All';
  const genderFilter = searchParams.get('gender') || 'All';
  const sizeFilter = searchParams.get('size') || 'All';
  const searchQuery = searchParams.get('q') || '';
  const sortParam = searchParams.get('sort');
  const sortBy: SortOption =
    sortParam === 'price-asc' || sortParam === 'price-desc' || sortParam === 'name'
      ? sortParam
      : 'featured';

  const updateQuery = (
    updates: Record<string, string | null>,
    replaceHistory = false
  ) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([key, value]) => {
      if (!value || value === 'All' || value === 'featured') {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    });
    const qs = params.toString();
    const targetUrl = qs ? `${pathname}?${qs}` : pathname;
    if (replaceHistory) {
      router.replace(targetUrl, { scroll: false });
    } else {
      router.push(targetUrl, { scroll: false });
    }
  };

  const setCoatFilter = (value: string) => updateQuery({ coat: value });
  const setColorFilter = (value: string) => updateQuery({ color: value });
  const setGenderFilter = (value: string) => updateQuery({ gender: value });
  const setSizeFilter = (value: string) => updateQuery({ size: value });
  const setSortBy = (value: SortOption) => updateQuery({ sort: value });
  const setSearchQuery = (value: string) => updateQuery({ q: value || null }, true);

  const filteredPuppies = useMemo(() => {
    return PUPPIES_DATA.filter((p) => {
      if (coatFilter !== 'All' && p.coatType !== coatFilter) return false;

      if (colorFilter !== 'All') {
        if (colorFilter === 'Dapple / Piebald') {
          if (!p.colorPattern.includes('Dapple') && !p.colorPattern.includes('Piebald')) return false;
        } else if (!p.colorPattern.includes(colorFilter)) {
          return false;
        }
      }

      if (genderFilter !== 'All' && p.gender !== genderFilter) return false;

      if (sizeFilter !== 'All' && p.size !== sizeFilter) return false;

      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const matchesName = p.name.toLowerCase().includes(q);
        const matchesColor = p.colorPattern.toLowerCase().includes(q);
        const matchesLitter = p.litterName.toLowerCase().includes(q);
        const matchesCoat = p.coatType.toLowerCase().includes(q);
        if (!matchesName && !matchesColor && !matchesLitter && !matchesCoat) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return 0;
    });
  }, [coatFilter, colorFilter, genderFilter, sizeFilter, searchQuery, sortBy]);

  const resetFilters = () => {
    router.push(pathname, { scroll: false });
  };

  return (
    <section id="puppies" className="py-12 sm:py-16 bg-[#FAF8F5] border-b border-[#E8DFD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E8DFD3]">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#8B4513] mb-2">
              <span>Curated Selection</span>
              <span aria-hidden="true">·</span>
              <span>AKC Certified Lineage</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#2D1B11] text-balance">
              Available Dachshund Puppies
            </h1>
            <p className="text-sm sm:text-base text-[#5A493D] mt-2 max-w-2xl">
              Each puppy is raised inside our home using the Puppy Culture enrichment program, receiving early neurological stimulation, microchipping, and certified veterinary clearance before{' '}
              <Link href="/puppies/near-me" className="text-[#8B4513] font-medium underline underline-offset-4 hover:text-[#2D1B11]">
                50-state delivery or local pickup
              </Link>
              . Browse dedicated lineage guides for{' '}
              <Link href="/coats/english-cream-dachshund" className="text-[#2D1B11] font-medium underline underline-offset-4 hover:text-[#8B4513]">
                English Cream
              </Link>
              ,{' '}
              <Link href="/coats/long-haired-dachshund" className="text-[#2D1B11] font-medium underline underline-offset-4 hover:text-[#8B4513]">
                Longhaired
              </Link>
              ,{' '}
              <Link href="/coats/dapple-dachshund" className="text-[#2D1B11] font-medium underline underline-offset-4 hover:text-[#8B4513]">
                Dapple
              </Link>
              , and{' '}
              <Link href="/coats/wirehaired-dachshund" className="text-[#2D1B11] font-medium underline underline-offset-4 hover:text-[#8B4513]">
                Wirehaired
              </Link>{' '}
              lines.
            </p>
          </div>

          <div className="text-sm text-[#5A493D] flex items-center gap-3">
            <span className="font-semibold text-[#2D1B11] tabular-nums">
              Showing {filteredPuppies.length} of {PUPPIES_DATA.length} Puppies
            </span>
            {(coatFilter !== 'All' || colorFilter !== 'All' || genderFilter !== 'All' || sizeFilter !== 'All' || searchQuery) && (
              <button
                onClick={resetFilters}
                className="text-xs text-[#8B4513] hover:underline font-medium cursor-pointer"
              >
                Reset Filters
              </button>
            )}
          </div>
        </div>

        {/* Search & Interactive Filter Bar */}
        <div className="py-6 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8C7B70]" />
              <input
                type="text"
                placeholder="Search by puppy name, color, coat..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full min-h-[48px] pl-10 pr-4 py-2.5 text-sm bg-white border border-[#D8CEBE] rounded-md focus:outline-none focus:border-[#8B4513] focus:ring-1 focus:ring-[#8B4513] text-[#2D1B11] placeholder-[#9E8E82]"
              />
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <ArrowUpDown className="w-4 h-4 text-[#8C7B70] shrink-0" />
              <span className="text-xs text-[#5A493D] font-medium whitespace-nowrap">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="min-h-[48px] px-3 py-2 text-xs sm:text-sm bg-white border border-[#D8CEBE] rounded-md text-[#2D1B11] focus:outline-none focus:border-[#8B4513]"
              >
                <option value="featured">Featured Order</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name">Alphabetical</option>
              </select>
            </div>
          </div>

          {/* Segmented Filter Buttons */}
          <div className="flex flex-wrap items-center gap-y-3 gap-x-6 pt-2 text-xs">
            {/* Coat Type */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[#6B5A4E] font-medium mr-1">Coat Type:</span>
              {(['All', 'Smooth', 'Longhaired', 'Wirehaired'] as const).map((type) => (
                <button
                  type="button"
                  key={type}
                  onClick={() => setCoatFilter(type)}
                  className={`min-h-[48px] sm:min-h-[40px] px-3.5 py-2 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    coatFilter === type
                      ? 'bg-[#2D1B11] text-white shadow-sm'
                      : 'bg-[#F2ECE3] text-[#4A3B32] hover:bg-[#E8DFD3]'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            {/* Color / Pattern */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[#6B5A4E] font-medium mr-1">Color:</span>
              {['All', 'English Cream', 'Red', 'Black & Tan', 'Dapple / Piebald'].map((col) => (
                <button
                  type="button"
                  key={col}
                  onClick={() => setColorFilter(col)}
                  className={`min-h-[48px] sm:min-h-[40px] px-3.5 py-2 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    colorFilter === col
                      ? 'bg-[#2D1B11] text-white shadow-sm'
                      : 'bg-[#F2ECE3] text-[#4A3B32] hover:bg-[#E8DFD3]'
                  }`}
                >
                  {col}
                </button>
              ))}
            </div>

            {/* Gender */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[#6B5A4E] font-medium mr-1">Sex:</span>
              {(['All', 'Male', 'Female'] as const).map((gender) => (
                <button
                  type="button"
                  key={gender}
                  onClick={() => setGenderFilter(gender)}
                  className={`min-h-[48px] sm:min-h-[40px] px-3.5 py-2 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    genderFilter === gender
                      ? 'bg-[#2D1B11] text-white shadow-sm'
                      : 'bg-[#F2ECE3] text-[#4A3B32] hover:bg-[#E8DFD3]'
                  }`}
                >
                  {gender}
                </button>
              ))}
            </div>

            {/* Size */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[#6B5A4E] font-medium mr-1">Size:</span>
              {(['All', 'Miniature', 'Standard'] as const).map((size) => (
                <button
                  type="button"
                  key={size}
                  onClick={() => setSizeFilter(size)}
                  className={`min-h-[48px] sm:min-h-[40px] px-3.5 py-2 rounded-md font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    sizeFilter === size
                      ? 'bg-[#2D1B11] text-white shadow-sm'
                      : 'bg-[#F2ECE3] text-[#4A3B32] hover:bg-[#E8DFD3]'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Puppy Grid */}
        {filteredPuppies.length === 0 ? (
          <div className="text-center py-16 bg-white border border-[#E8DFD3] rounded-xl my-6 p-8">
            <p className="text-base font-semibold text-[#2D1B11]">
              No puppies found matching your selected filters.
            </p>
            <p className="text-sm text-[#6B5A4E] mt-1">
              Try adjusting your coat or color selections, or join our upcoming litter waitlist.
            </p>
            <button
              onClick={resetFilters}
              className="mt-4 px-4 py-2 bg-[#2D1B11] text-white text-xs font-semibold rounded hover:bg-[#4A2E1B] transition-colors cursor-pointer"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-4">
            {filteredPuppies.map((puppy) => {
              const isAvailable = puppy.status === 'Available';

              return (
                <article
                  key={puppy.id}
                  className="group bg-white rounded-xl border border-[#E8DFD3] overflow-hidden flex flex-col transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
                >
                  <Link href={`/puppies/${puppy.slug}`} className="relative aspect-[4/3] bg-[#F5EFE6] overflow-hidden block">
                    <Image
                      src={puppy.image}
                      alt={`${puppy.name} - ${puppy.coatType} ${puppy.colorPattern} Dachshund Puppy`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />

                    <div className="absolute top-3 left-3 bg-[#FAF8F5]/95 backdrop-blur-sm px-2.5 py-1 rounded text-xs font-semibold text-[#2D1B11] border border-[#E0D3C1] shadow-xs">
                      {isAvailable ? 'Available' : 'Reserved'}
                    </div>

                    <div className="absolute top-3 right-3 bg-[#FAF8F5]/95 backdrop-blur-sm px-2 py-1 rounded text-xs text-[#5A493D] border border-[#E0D3C1]">
                      Ready {puppy.readyDate}
                    </div>
                  </Link>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#7A6A5E] mb-1.5">
                        <span>{puppy.coatType} Coat</span>
                        <span aria-hidden="true">·</span>
                        <span>{puppy.gender}</span>
                        <span aria-hidden="true">·</span>
                        <span>{puppy.size} (~{puppy.estimatedWeight})</span>
                      </div>

                      <div className="flex items-baseline justify-between">
                        <Link href={`/puppies/${puppy.slug}`}>
                          <h2 className="text-xl font-serif font-bold text-[#2D1B11] group-hover:text-[#8B4513] transition-colors">
                            {puppy.name}
                          </h2>
                        </Link>
                        <span className="text-lg font-serif font-bold text-[#2D1B11] tabular-nums">
                          ${puppy.price.toLocaleString()}
                        </span>
                      </div>

                      <div className="text-xs font-medium text-[#8B4513] mt-0.5">
                        {puppy.colorPattern} · {puppy.litterName}
                      </div>

                      <p className="text-xs text-[#5A493D] mt-2.5 line-clamp-2 leading-relaxed">
                        {puppy.personality}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#F2ECE3] text-[11px] text-[#6B5A4E] space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[#8C7B70]">Sire Lineage:</span>
                        <span className="font-medium text-[#2D1B11] truncate max-w-[190px]">
                          {puppy.sire}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-[#8C7B70]">Spine &amp; Eyes:</span>
                        <span className="text-[#2D5A27] font-medium flex items-center gap-1">
                          <Check className="w-3 h-3" /> IVDD/CDDY &amp; PRA Cleared
                        </span>
                      </div>
                    </div>

                    <div className="pt-2 grid grid-cols-2 gap-2.5">
                      <Link
                        href={`/puppies/${puppy.slug}`}
                        className="w-full min-h-[48px] py-2 px-3 text-xs font-semibold text-[#2D1B11] bg-[#FAF8F5] hover:bg-[#F2ECE3] border border-[#D8CEBE] rounded transition-colors flex items-center justify-center text-center"
                      >
                        Health &amp; Pedigree
                      </Link>
                      {isAvailable ? (
                        <Link
                          href={`/reserve?puppy=${puppy.slug}`}
                          className="w-full min-h-[48px] py-2 px-3 text-xs font-semibold rounded transition-colors flex items-center justify-center text-center bg-[#2D1B11] hover:bg-[#4A2E1B] text-white shadow-xs"
                        >
                          Reserve ($500)
                        </Link>
                      ) : (
                        <span className="w-full min-h-[48px] py-2 px-3 text-xs font-semibold rounded flex items-center justify-center text-center bg-stone-200 text-stone-500 cursor-not-allowed">
                          Reserved
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Waitlist Banner */}
        <div className="mt-14 p-6 sm:p-8 bg-[#F5EFE6] border border-[#E0D3C1] rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <div className="text-xs font-semibold tracking-wider text-[#8B4513]">
              Upcoming Planned Breedings · Spring &amp; Summer 2027
            </div>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#2D1B11]">
              Looking for a specific coat, color, or future date?
            </h3>
            <p className="text-xs sm:text-sm text-[#5A493D] max-w-xl">
              Our reservation deposit waitlist gives you priority 1st, 2nd, and 3rd pick of upcoming litters before public listing. Full refundability if the desired gender/coat is not born.
            </p>
          </div>
          <Link
            href="/reserve?type=waitlist"
            className="px-6 py-3 bg-[#2D1B11] hover:bg-[#4A2E1B] text-white text-xs sm:text-sm font-semibold rounded-md shadow-sm whitespace-nowrap transition-colors"
          >
            Join Priority Waitlist
          </Link>
        </div>
      </div>
    </section>
  );
}
