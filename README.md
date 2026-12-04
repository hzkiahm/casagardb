# Casagar

Casagar is a static room reservation prototype. Open `index.html` to enter the app.

## Project structure

- `pages/` contains the login, sign-up, room list, room details, booking, and profile screens.
- `pages/js/data.js` stores the room catalog and local room image paths.
- `pages/js/core.js` contains shared storage, navigation, header, and notification helpers.
- `pages/js/auth.js` handles login and account creation.
- `pages/js/rooms.js` renders the room list.
- `pages/js/room-detail.js` renders each room detail screen.
- `pages/js/booking.js` handles date selection, pricing, booking records, and confirmation.
- `pages/js/profile.js` handles profile editing and reservation history.
- `pages/js/app.js` selects the page renderer from the current URL.
- `pages/css/` contains shared styles and page-specific booking, profile, and room detail styles.
- `assets/images/` contains the room photos used by the room catalog.

## Local data

The prototype stores accounts, the current user, and reservations in browser `localStorage` using the keys `casagarAccounts`, `casagarUser`, and `casagarBookings`.

To update room names, prices, descriptions, amenities, or photos, edit `pages/js/data.js`.
