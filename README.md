# EasySuthu

EasySuthu is a full-stack Airbnb-style listing platform built with Node.js, Express, MongoDB, EJS, and Passport authentication.

Users can browse listings, search destinations, view listing details on a map, create/edit/delete their own listings, and post reviews with star ratings.

## Tech Stack

- Backend: Node.js, Express 5
- Database: MongoDB + Mongoose
- Templating: EJS + ejs-mate
- Auth: Passport Local + passport-local-mongoose
- Validation: Joi
- Uploads: Multer + Cloudinary
- Maps/Geocoding: Mapbox GL JS + Mapbox Geocoding SDK
- Styling/UI: Bootstrap 5, custom CSS, Font Awesome

## Project Structure

```text
.
|- app.js
|- cloudConfig.js
|- midddleware.js
|- schema.js
|- controllers/
|- models/
|- routes/
|- views/
|- public/
|- init/
`- utils/
```

## Features

- User signup, login, logout
- Session + flash messaging
- Listing CRUD
- Listing search by title/location/country/description
- Client-side category filters (Trending, Rooms, Mountains, etc.)
- Review create/delete with star ratings
- Mapbox map on listing details page
- Cloudinary image upload for listings

## Data Models

### User (`models/user.js`)
- `email` (required)
- Username/password handled by `passport-local-mongoose`

### Listing (`models/listing.js`)
- `title` (required)
- `description`
- `image`: `{ url, filename }`
- `price`
- `location`
- `country`
- `owner` -> `User`
- `reviews` -> `[Review]`
- `geometry`: GeoJSON Point (`type`, `coordinates`)

### Review (`models/review.js`)
- `rating` (1-5)
- `comment` (required)
- `author` -> `User` (required)
- `createdAt`

## Route Overview

### Listing routes (`routes/listing.js`)
- `GET /listings` -> list/search listings
- `GET /listings/new` -> render create form (auth required)
- `POST /listings` -> create listing
- `GET /listings/:id` -> listing detail
- `GET /listings/:id/edit` -> edit form (auth required)
- `PUT /listings/:id` -> update listing (owner only)
- `DELETE /listings/:id` -> delete listing (owner only)

### Review routes (`routes/review.js`)
- `POST /listings/:id/reviews` -> add review (auth required)
- `DELETE /listings/:id/reviews/:reviewId` -> delete review (author only)

### Auth routes (`routes/user.js`)
- `GET /signup`
- `POST /signup`
- `GET /login`
- `POST /login`
- `GET /logout`

## Environment Variables

Create a `.env` file in the project root with:

```env
MAP_TOKEN=your_mapbox_token
CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
```

Notes:
- `app.js` currently uses a hardcoded local Mongo URL: `mongodb://127.0.0.1:27017/easysuthu`.
- Session secret is currently hardcoded in `app.js` (`secretcode`).

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Start MongoDB locally.

3. Add the `.env` variables listed above.

4. Run the app:

```bash
node app.js
```

5. Open:

```text
http://localhost:8080/listings
```

## Seed Data

Sample listing data is provided in `init/data.js`.

To seed listings:

```bash
node init/index.js
```

Important:
- The seed script sets a fixed `owner` ObjectId (`691077b01cae131ca261f490`). Ensure this user exists in your database, or update the seed script before running.

## Middleware and Validation

- Auth checks: `isLoggedIn`
- Ownership checks: `isOwner`, `isReviewAuthor`
- Joi schema validation: `validateListing`, `validateReview`
- Async error wrapper: `wrapAsync`
- Centralized error handling via `ExpressError`

## Known Limitations / Improvement Opportunities

- `POST /listings` expects an uploaded file and may fail if no image is attached.
- `GET /listings/:id/edit` does not currently enforce `isOwner` middleware.
- Redirect persistence naming mismatch:
	- `isLoggedIn` stores `req.session.returnTo`
	- `saveRedirectUrl` reads `req.session.redirectUrl`
- No npm scripts for `start`/`dev` in `package.json` yet.
- Session secret and MongoDB URL should be moved to environment variables.

## Current Status

Project is functional for core listing/review/auth flows and is under active development.