// Both rentals live here. Pages, navigation and the booking form read from this list.
//
//   id:    what the booking server calls it. Saved with every booking, so don't change it.
//   slug:  used in the page address, /stays/slug
//
//   summary:      one line for the home page
//   description:  the paragraph at the top of the property page
//
// To finish a listing:
//   images:     add { src: '/images/main/web/name.webp', alt: '...' }; the first is the cover photo
//   amenities:  groups of { name, detail }, where detail is optional; copy the main house's layout.
//               icon is one of the names in components/Amenities.jsx
//   maxGuests:  a number; shown on the page and in the house rules, and caps the booking form
//   airbnbUrl:  the listing's full Airbnb link
export const properties = [
  {
    id: 'main-house',
    slug: 'main-house',
    name: 'Main House',
    bedrooms: 3,
    bathrooms: 2,
    summary: 'A large living room, full kitchen and three bedrooms, with access to a turf backyard and covered patio.',
    description:
      'The living room has a vaulted ceiling, a large sectional, two recliners and a TV. It opens to a full kitchen with granite counters, and there’s a dining table by the front window. One bedroom has its own bathroom with a walk-in shower, another has two twin daybeds, and the third has an iron-frame bed. Outside, there’s a front yard, a turf backyard and a covered brick patio. The yards are open to guests of both houses.',
    images: [
      { src: '/images/main/web/main-house-01-living-room-1.webp', alt: 'Living room with a sectional sofa, two recliners and a vaulted ceiling, open to the kitchen' },
      { src: '/images/main/web/main-house-02-living-room-2.webp', alt: 'Living room and dining table beside the front door' },
      { src: '/images/main/web/main-house-03-living-room-3.webp', alt: 'Living room with a large sectional facing the TV' },
      { src: '/images/main/web/main-house-04-living-room-4.webp', alt: 'Living room seating with the TV and kitchen counter behind' },
      { src: '/images/main/web/main-house-05-dining-area.webp', alt: 'Round wooden dining table by a large shuttered window' },
      { src: '/images/main/web/main-house-06-kitchen-1.webp', alt: 'Kitchen with granite counters, stainless stove and a high-top table' },
      { src: '/images/main/web/main-house-07-kitchen-2.webp', alt: 'Kitchen with wood cabinets, white refrigerator and view to the living room' },
      { src: '/images/main/web/main-house-08-breakfast-nook.webp', alt: 'Breakfast nook with a high-top table and stools' },
      { src: '/images/main/web/main-house-09-laundry-room.webp', alt: 'Laundry room with a stacked washer and dryer' },
      { src: '/images/main/web/main-house-10-twin-bedroom.webp', alt: 'Blue bedroom with two twin daybeds and a wall-mounted TV' },
      { src: '/images/main/web/main-house-11-hall-bathroom.webp', alt: 'Bathroom with a double vanity and a tub with shower' },
      { src: '/images/main/web/main-house-12-rose-bedroom-1.webp', alt: 'Rose-colored bedroom with an iron-frame bed' },
      { src: '/images/main/web/main-house-13-yellow-bedroom-1.webp', alt: 'Yellow bedroom with a white bed and shuttered window' },
      { src: '/images/main/web/main-house-14-yellow-bedroom-2.webp', alt: 'Yellow bedroom looking toward its attached bathroom' },
      { src: '/images/main/web/main-house-15-ensuite-bathroom.webp', alt: 'Attached bathroom with a walk-in shower' },
      { src: '/images/main/web/main-house-16-backyard.webp', alt: 'Backyard with green turf and a covered brick patio' },
      { src: '/images/main/web/main-house-17-side-entrance-patio.webp', alt: 'Side door to the laundry room, next to a brick patio' },
    ],
    amenities: [
      {
        group: 'Kitchen',
        icon: 'kitchen',
        items: [
          { name: 'Full kitchen' },
          { name: 'Refrigerator' },
          { name: 'Stove', detail: 'Electric, 4 burners' },
          { name: 'Dishwasher' },
          { name: 'Coffee maker' },
          { name: 'Cooking basics', detail: 'Pots and pans, oil, salt and pepper' },
        ],
      },
      {
        group: 'Bathroom',
        icon: 'bathroom',
        items: [
          { name: 'Bathtub' },
          { name: 'Hot water' },
          { name: 'Hair dryer' },
          { name: 'Essentials', detail: 'Towels, bed sheets, soap, shampoo and toilet paper' },
        ],
      },
      {
        group: 'Bedroom and laundry',
        icon: 'bedroom',
        items: [
          { name: 'Bed linens' },
          { name: 'Extra pillows and blankets' },
          { name: 'Room-darkening shades' },
          { name: 'Clothing storage' },
          { name: 'Hangers' },
          { name: 'Washer/Dryer', detail: 'In unit' },
          { name: 'Iron' },
        ],
      },
      {
        group: 'Comfort and leisure',
        icon: 'comfort',
        items: [
          { name: 'Beach access' },
          { name: 'Wifi' },
          { name: 'TV' },
          { name: 'Air conditioning' },
          { name: 'Heating' },
        ],
      },
      {
        group: 'Parking and workspace',
        icon: 'parking',
        items: [
          { name: 'Free parking on premises', detail: 'The garage isn’t available' },
          { name: 'Dedicated workspace', detail: 'Desk or table with a power source' },
        ],
      },
      {
        group: 'Safety',
        icon: 'safety',
        items: [
          { name: 'Smoke alarm' },
          { name: 'Carbon monoxide alarm' },
        ],
      },
    ],
    maxGuests: 8,
    airbnbUrl: 'https://www.airbnb.com/rooms/1810336492352292259',
  },
  {
    id: 'adu',
    slug: 'guest-house',
    name: 'Guest House',
    bedrooms: 1,
    bathrooms: 1,
    summary: 'A second-floor one-bedroom with a big sectional, a kitchen counter to eat at and room for up to three.',
    description:
      'On the second floor, above the garage, the guest house has vaulted ceilings and a wide arched window in the living room, with a large sectional and a TV. The living room opens to a kitchen area with stone counters and three stools. The bedroom has a dresser and a double-door closet, and the bathroom has a tiled walk-in shower. The front yard and backyard are open to guests of both houses.',
    images: [
      { src: '/images/adu/web/adu-01-living-room-1.webp', alt: 'Living room with a gray sectional sofa, large window and TV' },
      { src: '/images/adu/web/adu-02-living-room-2.webp', alt: 'Living room with a light blue wall, looking toward the hallway' },
      { src: '/images/adu/web/adu-03-living-room-3.webp', alt: 'Living room open to the kitchen, with an arched window' },
      { src: '/images/adu/web/adu-04-living-room-4.webp', alt: 'Open living room and kitchen with a TV and counter seating' },
      { src: '/images/adu/web/adu-05-kitchen-1.webp', alt: 'Kitchen with wood cabinets and three stools at the counter' },
      { src: '/images/adu/web/adu-06-kitchen-2.webp', alt: 'Kitchen sink and stone counters beside a window' },
      { src: '/images/adu/web/adu-07-bathroom.webp', alt: 'Bathroom with a stone-topped vanity and glass corner shower' },
      { src: '/images/adu/web/adu-08-shower.webp', alt: 'Tiled shower with a wall niche' },
      { src: '/images/adu/web/adu-09-bedroom-1.webp', alt: 'Bedroom with a patchwork quilt, nightstand and dresser' },
      { src: '/images/adu/web/adu-10-bedroom-2.webp', alt: 'Bedroom with two windows and a double-door closet' },
      { src: '/images/adu/web/adu-11-aerial-ocean.webp', alt: 'Aerial view of the neighborhood with the ocean a short distance away' },
      { src: '/images/adu/web/adu-12-aerial-bay.webp', alt: 'Aerial view over Pacific Beach toward the bay and coastline' },
      { src: '/images/adu/web/adu-13-exterior.webp', alt: 'Street view of the building, with the upstairs unit above the driveway' },
    ],
    amenities: [
      {
        group: 'Kitchen',
        icon: 'kitchen',
        items: [
          { name: 'Refrigerator' },
          { name: 'Coffee maker' },
        ],
      },
      {
        group: 'Bathroom',
        icon: 'bathroom',
        items: [
          { name: 'Hot water' },
          { name: 'Hair dryer' },
          { name: 'Essentials', detail: 'Towels, bed sheets, soap, shampoo and toilet paper' },
        ],
      },
      {
        group: 'Bedroom',
        icon: 'bedroom',
        items: [
          { name: 'Bed linens' },
          { name: 'Extra pillows and blankets' },
          { name: 'Room-darkening shades' },
          { name: 'Clothing storage' },
          { name: 'Hangers' },
          { name: 'Iron' },
        ],
      },
      {
        group: 'Comfort and leisure',
        icon: 'comfort',
        items: [
          { name: 'Beach access' },
          { name: 'Wifi' },
          { name: 'TV' },
          { name: 'Air conditioning' },
          { name: 'Heating' },
        ],
      },
      {
        group: 'Parking and workspace',
        icon: 'parking',
        items: [
          { name: 'Free parking on premises', detail: 'The garage isn’t available' },
          { name: 'Dedicated workspace', detail: 'Desk or table with a power source' },
        ],
      },
      {
        group: 'Safety',
        icon: 'safety',
        items: [
          { name: 'Smoke alarm' },
          { name: 'Carbon monoxide alarm' },
        ],
      },
    ],
    maxGuests: 3,
    airbnbUrl: 'https://www.airbnb.com/rooms/1846656716614234236',
  },
]

// Apply to both rentals. The guest limit is added from each rental's maxGuests.
export const houseRules = [
  { name: 'No additional guests', detail: 'During the stay', icon: 'visitors' },
  { name: 'No pets', icon: 'pets' },
  { name: 'No smoking', detail: 'Includes vaping and e-cigarettes', icon: 'smoking' },
  { name: 'No events', icon: 'events' },
  { name: 'Lock up at checkout', icon: 'lock' },
]

// Shown in this order and numbered automatically. `only` limits a step to one rental.
export const checkoutSteps = [
  { name: 'Kitchen', detail: 'Dispose of any leftover food.' },
  {
    name: 'Trash',
    detail: 'Take trash and recycling to the appropriate outdoor bins. Please make sure no food or trash is left inside the property.',
  },
  {
    name: 'Towels and linens',
    detail: 'Gather used towels, washcloths and bath mats. Place used towels and linens in the laundry room.',
    only: 'main-house',
  },
  { name: 'Final walkthrough', detail: 'Turn off all lights and appliances. Turn off the air conditioning. Close all windows.' },
]

// Also accepts the id, for saved bookings and for old links such as /stays/adu.
export const getProperty = (key) => properties.find((p) => p.slug === key || p.id === key)

export const roomSummary = ({ bedrooms, bathrooms }) =>
  `${bedrooms} ${bedrooms === 1 ? 'bed' : 'beds'}, ${bathrooms} ${bathrooms === 1 ? 'bath' : 'baths'}`
