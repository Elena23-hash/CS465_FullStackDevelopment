MODULE EIGHT JOURNAL

ARCHITECTURE

Compare and contrast the types of frontend development you used (Express HTML, JavaScript, and the SPA).

The customer website uses Express with Handlebars templates. A request goes through a route and a controller, the server builds the full HTML page, and the browser just displays it. That is simple, loads quickly, and is good for search engines, so it suits a public site, but every action reloads the whole page. JavaScript ties the whole stack together. It runs on the server in Node (my Express controllers even use fetch to call my own API), and in the browser it runs as the compiled Angular code.

The admin SPA built with Angular loads one page once and then swaps components in and out, asking the API for JSON when it needs data. It feels faster and supports richer features like forms with validation, reusable cards, and a login screen, but it needs more setup (the Angular CLI, TypeScript, CORS, and token handling) and a bigger first load. I used server rendering for the public site and a SPA for the admin site because each one fits its job.

Why did the backend use a NoSQL MongoDB database?

MongoDB stores data as JSON-like documents, which are the same shape as the JavaScript objects used in Node, Express, and Angular, so data moves through the app with almost no translation. A trip is a self-contained record, so it fits a document well and doesn't need joins. The flexible schema also means I can add fields later (like bookings or itineraries) without changing tables, and I could seed the database straight from a JSON file. Mongoose still adds a schema and validation so the data stays consistent. The trade-off is that relationships between collections are handled in code, which would matter more as customers and bookings are added.

FUNCTIONALITY

How is JSON different from JavaScript, and how does it tie the frontend and backend together?

JavaScript is a programming language that can run logic with functions, variables, and loops. JSON is just a text format for data: objects, arrays, strings, numbers, booleans, and null, with keys in double quotes. It can't hold functions or comments. JSON connects every piece of this project. MongoDB stores documents that look like JSON, Mongoose turns them into objects, Express sends them with res.json(), and Angular's HttpClient receives them and uses them as Trip objects in the browser. Even the login token carries its data as JSON, and my seed file trips.json is JSON too.

When did I refactor code, and what are the benefits of reusable UI components?

I refactored in almost every module:

- Module 2: moved the routes and views into app_server, added controllers (MVC), and pulled the header and footer into Handlebars partials.
- Module 3: replaced the hard-coded trip HTML with a Handlebars {{#each}} loop over JSON data.
- Modules 4 and 5: moved the database code into a separate app_api and changed the Travel page to fetch trips from the API instead of reading trips.json directly (separation of concerns).
- Module 6: split the Angular app into trip-listing and trip-card components, with one TripDataService for all API calls.
- Module 7: added an interceptor that attaches the token to every API request instead of adding it in each call, plus a route guard for the admin pages.

Reusable components pay off quickly. One trip-card component draws every trip, so a change (like adding the Delete button) happens once and shows up on every card. The same goes for the header and footer partials, the navbar, and the data service. That means less code, a consistent look, fewer bugs, and easier testing.

TESTING

Explain your understanding of methods, endpoints, and security in a full stack application.

Each HTTP method maps to an action: GET reads, POST creates, PUT updates, and DELETE removes. An endpoint is a URL plus a method, like GET /api/trips/:tripCode, and each one should return JSON and the right status code (200, 201, 400, 401, 404, or 500). I tested the API on its own in Postman before connecting the Angular app, so I could tell whether a problem was in the API or in the front end. I tested the success cases and the failure cases too, like an unknown trip code returning 404 and missing fields returning 400.

Security adds another layer to test. Reading trips is public, but POST, PUT, and DELETE need a JWT in the Authorization header. I tested the protected endpoints with no token, with a tampered token, and with a valid token. This made testing harder: I had to log in first and copy a token that expires after an hour, Postman ignores CORS so a request could work there and still fail in the browser, and passwords are stored as hashes, so I registered test users instead of reading passwords from the database. The main lesson is that the server has to enforce security. Hiding the Edit and Delete buttons in Angular is a convenience, and the real protection is the token check on the API.

REFLECTION

How has this course helped me reach my professional goals, and what skills have I developed?

This course gave me a working picture of how a complete application is built: how data is stored, served by an API, shown in a browser, and protected. The skills I developed include building REST APIs with Express and Mongoose, designing schemas and validation in MongoDB, building an Angular app with components, services, routing, and forms, adding JWT authentication with password hashing, testing APIs with Postman, and using Git branches and GitHub to track each stage of a project. I also wrote a software design document with architecture, sequence, and class diagrams, which taught me to explain technical decisions to a client.

I already work as a data analyst, so following data from a database through an API to a screen builds directly on that background. Employers look for developers who can work across the stack, understand APIs and security basics, and document their work, and this project is something I can show for all of that.

# CS465_FullStackDevelopment
