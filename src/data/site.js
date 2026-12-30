// Site-wide text. Edit here rather than in the components.
export const site = {
  name: 'Rent Cass',
  area: 'Pacific Beach, San Diego',
  manager: {
    name: 'Jacob Silverman',
    phone: '(760) 815-7801',
    email: 'cassstreetpb@gmail.com',
  },
  // Footer links to Google Maps.
  nearby: ['Crystal Pier', 'Tourmaline Surf Park', 'Garnet Avenue', 'Mission Bay Park', 'Belmont Park'],
  // City of San Diego short-term rental license, and Transient Occupancy Tax (TOT) certificate number.
  // Strings, shown in the footer and on the property and booking pages. Hidden while null.
  licenseNumber: 'STR-14466L',
  taxCertificate: null,
  // Where the map pin goes. Visitors can see this. For a neighborhood-only map, use
  // 'Pacific Beach, San Diego, CA' instead.
  mapLocation: '4562 Cass Street, San Diego, CA 92109',
  // Footer only. Optional: set VITE_PUBLIC_ADDRESS in .env.local to publish the street address.
  address: import.meta.env.VITE_PUBLIC_ADDRESS || null,
}
