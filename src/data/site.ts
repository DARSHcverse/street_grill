// All business details live here. Update this file, rebuild, done.

export const site = {
  name: 'Street Grill',
  company: 'Origin Ventures Pvt Ltd',
  tagline: 'Halal street grill · Horana',
  description:
    'Street Grill is a halal shawarma and street grill in Munagama, Horana. Chicken, beef, fish and lamb/mutton shawarma, mandi, wings, loaded fries, plus karak chai and tea-time snacks. Order on PickMe, Uber Eats or MyParcel.lk.',
  phone: '+94 74 337 3980',
  phoneHref: 'tel:+94743373980',
  email: 'originventuresltd@gmail.com', // TODO: swap to the Street Grill email when created
  address: {
    street: 'No. 338, Rathnapura Road',
    locality: 'Munagama',
    city: 'Horana',
    country: 'Sri Lanka',
    countryCode: 'LK',
  },
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=No.+338+Rathnapura+Road+Munagama+Horana+Sri+Lanka',
  mapsEmbed:
    'https://www.google.com/maps?q=No.+338+Rathnapura+Road,+Munagama,+Horana,+Sri+Lanka&output=embed',
  hours: {
    restaurant: { label: 'Every day', open: '11:00', close: '23:00', display: '11am – 11pm' },
    teaTime: { label: 'Every day', open: '15:00', close: '20:00', display: '3pm – 8pm' },
  },
  // Flip to true on launch day (with the order URLs below filled in).
  // false: hero says "Coming soon", copy avoids claiming live delivery.
  launched: false,
  launchNote: 'Delivery opens soon',
  halal: true,
  // Halal certificate details. Fill in when received; shown in the footer.
  halalCert: '',
  // Map pin for Google structured data. Fill in from Google Maps (right-click the pin).
  geo: null as { lat: number; lng: number } | null,
  // Delivery app store links. Leave '' until live; buttons show "Coming soon".
  order: [
    { id: 'pickme', name: 'PickMe Food', url: '' },
    { id: 'ubereats', name: 'Uber Eats', url: '' },
    { id: 'myparcel', name: 'MyParcel.lk', url: '' },
  ],
  // Social profiles. Leave '' to hide.
  social: {
    facebook: '',
    instagram: 'https://www.instagram.com/streetgrill_official/',
    tiktok: '',
  },
} as const;

export type OrderLink = (typeof site.order)[number];
