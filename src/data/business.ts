// ============================================================
// MFC MANIKANTA FOOD COURT — Business Data
// Source: Google Maps listing, Swiggy, Magicpin, Justdial
// Last verified: November 2026
// ============================================================

export const business = {
  name: 'MFC Manikanta Food Court',
  nameShort: 'MFC',
  nameFull: 'MFC MANIKANTA FOOD COURT',
  nameTeluguHint: 'MFC మణికంఠ FOOD కోర్ట్',
  tagline: 'Where Flavours Meet Family',
  description:
    'MFC Manikanta Food Court is a beloved multi-cuisine dining destination in Thagarapuvalasa, Visakhapatnam — serving families since 1996. From aromatic biryanis and sizzling starters to handcrafted cakes, traditional Indian sweets, and bakery delights, MFC is where every occasion is celebrated with great food.',
  shortDescription:
    'Multi-cuisine food court and bakery in Thagarapuvalasa — famous for biryanis, sweets, bakery, and family dining.',
  established: '1996',

  address: {
    line1: '1-49-163, Bheemunipatnam Main Road',
    line2: 'Thagarapuvalasa, Bheemunipatnam',
    city: 'Visakhapatnam',
    state: 'Andhra Pradesh',
    pincode: '531162',
    full: '1-49-163, Bheemunipatnam Main Road, Thagarapuvalasa, Visakhapatnam, Andhra Pradesh 531162',
    road: 'Bheemili - Thagarapuvalasa Rd',
    plusCode: 'WCMG+5H Thagarapuvalasa, Andhra Pradesh',
    googleMapsUrl:
      'https://www.google.com/maps/place/MFC+MANIKANTA+FOOD+COURT/@17.9329716,83.4264539,17z',
    directionsUrl:
      'https://www.google.com/maps/dir//MFC+MANIKANTA+FOOD+COURT/@17.9329716,83.4264539,17z',
    lat: 17.9329716,
    lng: 83.4264539,
  },

  phone: {
    primary: '+91 80834 44888',
    primaryRaw: '918083444888',
    secondary: '+91 90546 08205',
    bakery: '+91 99120 00350',
  },

  whatsapp: {
    // Use primary number for WhatsApp enquiry — confirm with owner before go-live
    number: '918083444888',
    defaultMessage: 'Hello MFC! I would like to enquire about your menu and availability.',
  },

  // Verified from Google Maps
  rating: 4.0,
  reviewCount: 3899,
  priceRange: '₹200 – ₹1,000 per person',
  avgCostForTwo: '₹400 – ₹600',

  // Verified from Google Maps Overview tab
  services: {
    dineIn: true,
    driveThrough: true,
    delivery: true, // No-contact delivery via Swiggy
    takeaway: true,
    tableReservation: true, // Available via Swiggy Dineout
    catering: true,
  },

  // Google Maps hours (verified from listing — Closes 10:30 PM shown live)
  // Full week hours need owner confirmation; listing shows open until 10:30 PM
  hours: {
    note: 'Please confirm full weekly hours with the business before publishing.',
    general: 'Open Daily · Closes 10:30 PM',
    // Peak hours from Google Popular Times:
    peakTimes: 'Busiest around 5 PM – 7 PM',
  },

  layout: {
    description:
      'Ground floor features the Sweets, Bakery & Snacks section. Upper floor houses the full Food Court restaurant with family seating.',
    floors: ['Ground Floor: Sweets, Bakery & Snacks', 'Upper Floor: Food Court Restaurant & Dining'],
  },

  deliveryPlatforms: [
    {
      name: 'Swiggy',
      url: 'https://www.swiggy.com/restaurants/manikanta-food-court-mfc-thagarapuvalasa-vizag-113412',
    },
    {
      name: 'Magicpin',
      url: 'https://magicpin.in/Vizag/Thagarapuvalasa/Restaurant/Manikanta-Food-Court-Mfc/store/165a567/',
    },
  ],

  social: {
    // Add verified social links when available from owner
    facebook: null,
    instagram: null,
    youtube: null,
  },

  website: {
    official: 'https://srimanikantasweets.in',
    note: 'Related bakery brand website — confirm with owner if this is the official MFC domain.',
  },

  reviewHighlights: [
    'They serve biryani, fried chicken bucket, starters, pizza, burger in dining.',
    'Good family hotel with delicious food affordable price & superb staff.',
    'Very nice place for different sweets, farshans and dry food items.',
  ],

  keyTopics: [
    { label: 'Sweets', mentions: 63 },
    { label: 'Biryani', mentions: 58 },
    { label: 'Bakery', mentions: 28 },
    { label: 'Bobbatlu', mentions: 6 },
  ],
}

export default business
