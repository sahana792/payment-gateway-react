
# PayFlow - Payment Gateway UI

## Project Overview

PayFlow is a responsive payment gateway interface
developed using React.js.

It simulates a payment lifecycle without using
third-party payment SDKs.

## Technologies Used

- React.js
- Vite
- JavaScript
- Zustand
- CSS3
- LocalStorage
- AbortController

## Features

- Real-time payment form validation
- Card number auto-formatting
- Visa, Mastercard and Amex detection
- Live credit card preview
- INR and USD currency selection
- Mock payment gateway
- Payment success and failure handling
- Six-second frontend timeout
- Retry mechanism with maximum three attempts
- Unique transaction IDs
- Persistent transaction history
- Transaction details view
- Responsive design

## Installation

Clone the repository:

git clone YOUR_GITHUB_REPOSITORY_URL

Navigate to the project:

cd payment-gateway

Install dependencies:

npm install

Start the development server:

npm run dev

## Payment Simulation

The mock gateway randomly generates:

- Success: 60%
- Failure: 25%
- Timeout: 15%

The frontend uses AbortController to cancel
requests after six seconds.

## Important Note

This is a frontend demonstration project.
No real financial transactions are performed.
No real card details should be entered.

## Author

Your Name
