import { NextResponse } from 'next/server';
import { isValidEmail, sendReservationEmails } from '@/lib/mailer';
import { PUPPIES_DATA, UPCOMING_LITTERS, US_STATE_SHIPPING } from '@/lib/puppyData';

export const runtime = 'nodejs';

const PAYMENT_LABELS: Record<string, string> = {
  'credit-card': 'Credit / Debit Card',
  chime: 'Chime',
  'apple-pay': 'Apple Pay',
  'bank-transfer': 'Bank Transfer',
};

const TRANSPORT_LABELS: Record<string, string> = {
  'flight-nanny': 'In-Cabin Flight Nanny',
  'ground-vip': 'Climate Ground Courier',
  'estate-pickup': 'Estate VIP Visit & Pickup',
};

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json(
        { error: 'Invalid reservation request.' },
        { status: 400 }
      );
    }

    const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const state =
      typeof body.state === 'string' && US_STATE_SHIPPING[body.state]
        ? body.state
        : 'TX';
    const housingType =
      typeof body.housingType === 'string' ? body.housingType.trim() : 'Single Family Home';
    const experienceLevel =
      typeof body.experienceLevel === 'string'
        ? body.experienceLevel.trim()
        : 'Experienced Dachshund Parent';
    const hoursAlone =
      typeof body.hoursAlone === 'string' ? body.hoursAlone.trim() : '2 - 4 hours alone';
    const selectionType =
      body.selectionType === 'upcoming-litter'
        ? 'upcoming-litter'
        : 'specific-puppy';
    const transportMethod =
      typeof body.transportMethod === 'string' ? body.transportMethod : 'flight-nanny';
    const paymentMethod =
      typeof body.paymentMethod === 'string' && PAYMENT_LABELS[body.paymentMethod]
        ? body.paymentMethod
        : 'credit-card';

    if (!fullName || !email || !phone) {
      return NextResponse.json(
        { error: 'Full name, email address, and phone number are required.' },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    if (body.agreementAccepted !== true) {
      return NextResponse.json(
        { error: 'Please accept the deposit and 10-year health warranty terms.' },
        { status: 400 }
      );
    }

    const selectedPuppy = PUPPIES_DATA.find((p) => p.id === body.selectedPuppyId) || PUPPIES_DATA[0];
    const selectedLitter =
      UPCOMING_LITTERS.find((l) => l.id === body.selectedLitterId) || UPCOMING_LITTERS[0];

    const selectedLabel =
      selectionType === 'specific-puppy'
        ? `${selectedPuppy.name} (${selectedPuppy.size} ${selectedPuppy.coatType} ${selectedPuppy.colorPattern})`
        : selectedLitter.title;

    const totalPuppyPrice =
      selectionType === 'specific-puppy' ? selectedPuppy.price : 3400;
    const depositAmount = 500;

    const stateQuote = US_STATE_SHIPPING[state];
    const shippingEstimate =
      transportMethod === 'flight-nanny'
        ? stateQuote?.flightNannyEst || 450
        : transportMethod === 'ground-vip' && stateQuote?.groundAvailable !== false
        ? stateQuote?.groundVipEst || 580
        : 200;

    const remainingBalance = totalPuppyPrice - depositAmount;
    const confirmationId = `RCD-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    await sendReservationEmails({
      confirmationId,
      selectionType,
      selectedLabel,
      totalPuppyPrice,
      depositAmount,
      shippingEstimate,
      remainingBalance,
      fullName,
      email,
      phone,
      state,
      housingType,
      experienceLevel,
      hoursAlone,
      transportMethodLabel:
        TRANSPORT_LABELS[transportMethod] || 'In-Cabin Flight Nanny',
      paymentMethodLabel: PAYMENT_LABELS[paymentMethod] || 'Credit / Debit Card',
    });

    return NextResponse.json({
      ok: true,
      confirmationId,
    });
  } catch (err) {
    console.error(
      'Reservation email delivery failed:',
      err instanceof Error ? err.message : 'Unknown error'
    );
    return NextResponse.json(
      {
        error:
          'Unable to send reservation confirmation email right now. Please contact concierge@royalcrowndachshund.com.',
      },
      { status: 500 }
    );
  }
}
