#### Submitted by:
INF248
1. Magalona, Hezekiah A.
2. Recaña, Fiona Mai R.
3. Taguinod, Ginziel S.

# Casagar

## Description
Casagar is a room reservation prototype with an Express API and MongoDB storage.

## Run locally

1. Start MongoDB locally. The API connects to `mongodb://127.0.0.1:27017/casagartbl`.
2. In the project folder, run `npm install` once, then `npm start`.
3. In a second terminal in the project folder, run `python -m http.server 8080`.
4. Open http://localhost:8080. The root page redirects to the login screen.

## Project structure

- `pages/` contains the login, sign-up, room list, room details, booking, and profile screens.
- `pages/js/data.js` stores the room catalog and local room image paths.
- `pages/js/core.js` contains shared API, session, navigation, header, and notification helpers.
- `pages/js/auth.js` handles login and account creation through the API.
- `pages/js/rooms.js` renders the room list.
- `pages/js/room-detail.js` renders each room detail screen.
- `pages/js/booking.js` handles date selection, pricing, booking records, and confirmation.
- `pages/js/profile.js` handles customer profile editing and reservation history.
- `pages/js/app.js` selects the page renderer from the current URL.
- `pages/css/` contains shared styles and page-specific booking, profile, and room detail styles.
- `assets/images/` contains the room photos used by the room catalog.

## MongoDB data

- Customer profiles are stored in the `customers` collection in the `casagartbl` database.
- Reservations are stored in the `reservations` collection in the same database.
- Passwords are hashed by the API and are never returned to the browser.
- The browser stores only the signed-in customer profile and temporary session token in `localStorage`.

To update room names, prices, descriptions, amenities, or photos, edit `pages/js/data.js`.
