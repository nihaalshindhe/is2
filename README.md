### README.md

#### Counsel Assistant - Mini Assignment

This is a backend-focused mini-assignment that implements a basic "counseling" service for cosmetic treatments. The project uses a Node.js/Express server with an SQLite database and a simple HTML/vanilla JS frontend.

#### How to Run

1.  **Install dependencies** `npm install`
2.  **Seed the database** `npm run seed`
3.  **Start the server** `npm start`
4.  **For running tests** `npm test`

#### Scoring Explanation
The score for each package is calculated as:

**Score = 60 − treatment downtime (days) − price/1000**

Where 60 is the efficacy, and downtime and price reduce the score.
