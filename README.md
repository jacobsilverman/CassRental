# CassRental

The website for managing and marketing the Cass Street Stays rentals in Pacific Beach, San Diego: the main house (3 bed, 2 bath) and the guest house (1 bed, 1 bath). Built with React, Vite and React Router.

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

Its README covers how bookings work, the settings, and going live.

## Environments

| | Local | Production |
|---|---|---|
| Start it | `npm run dev` | `npm run deploy` |
| Website | http://localhost:5173 | https://rentcass.com |
| Settings | `.env.local` | `.env.production` |
| Booking server | http://localhost:5000 | Heroku |

`npm run deploy` builds the site and publishes it to the `gh-pages` branch. Pushing to `main` does not update the live site.

On a new computer, create `.env.local` with `VITE_API_URL=http://localhost:5000` and the Firebase values below. The live build also uses it for anything `.env.production` leaves out, such as the Firebase values. All `VITE_` values are visible to visitors, so never put passwords in any of these files.

## Sign-in

Signing in is optional. Anyone can book by confirming their email; an account also lets guests see and cancel their stays. They can sign in with email and password, Google or a phone code (Firebase project `cassrental-c5e33`). Set `VITE_FIREBASE_API_KEY` and `VITE_FIREBASE_APP_ID` in `.env.local`. To print the values:

```
npx -y firebase-tools@latest apps:sdkconfig WEB --project cassrental-c5e33
```

On the account page, guests can see and change their name, email, phone number and password. A new email takes effect once they open the link Firebase sends to it, and a new phone number needs a code by text, so phone sign-in must be turned on.

New accounts need a name and a strong password, entered twice. The form checks the password, but only Firebase can enforce it, including for password resets. In the Firebase console, open Authentication > Settings > Password policy, choose "Require enforcement", and turn on uppercase, lowercase, numeric and special characters with a minimum length of 8.

## Street address

The map on the home and property pages pins the exact address, set by `mapLocation` in `src/data/site.js`. Change it to `'Pacific Beach, San Diego, CA'` to show only the neighborhood.

The footer shows only the neighborhood. To show the street address there too, set `VITE_PUBLIC_ADDRESS` in `.env.local`.

## Deploying

This is a single-page app, so the host must serve `index.html` for unknown paths. Otherwise, opening `/stays/guest-house` directly returns a 404.
