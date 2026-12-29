# CassRental

The website for managing and marketing the Cass Street Stays rentals in Pacific Beach, San Diego: the main house (3 bed, 2 bath) and the ADU (1 bed, 1 bath). Built with React, Vite and React Router.

## Run it

Needs Node 22.12 or newer.

```
npm install
npm run dev      # local site at http://localhost:5173
npm run build    # production files in dist/
npm run lint
```

## Where things are

- `src/data/properties.js`: both rentals (rooms, photos, amenities, guest limit, Airbnb link)
- `src/data/site.js`: site name, manager contact details, nearby places, license number and map location
- `src/pages/`: home, property, calendar, contact and not-found pages
- `src/services/`: calls to the booking server
- `src/index.css`: all styles; colors are at the top

## Booking and contact

The calendar and contact form need the server in the separate `CassRentalBackend` folder. Run it in a second terminal:

```
cd ../CassRentalBackend
npm install
npm run dev      # http://localhost:5000
```

Its README covers how bookings work, the settings, and going live. When building the live site, set `VITE_API_URL` to the server's address.

## Sign-in

Signing in is optional. Anyone can book by confirming their email; an account also lets guests see and cancel their stays. They can sign in with email and password, Google or a phone code (Firebase project `cassrental-c5e33`). Copy `.env.example` to `.env.local` and fill in the two `VITE_FIREBASE_` values, or print them with:

```
npx -y firebase-tools@latest apps:sdkconfig WEB --project cassrental-c5e33
```

## Street address

The map on the home and property pages pins the exact address, set by `mapLocation` in `src/data/site.js`. Change it to `'Pacific Beach, San Diego, CA'` to show only the neighborhood.

The footer shows only the neighborhood. To show the street address there too, copy `.env.example` to `.env.local` and set `VITE_PUBLIC_ADDRESS`.

## Deploying

This is a single-page app, so the host must serve `index.html` for unknown paths. Otherwise, opening `/stays/adu` directly returns a 404.
