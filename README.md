# Finternet Demo Account

A demo application simulating a user account for the Finternet ecosystem, featuring wallet management, health vouchers, credentials, and payment flows.

## Features

- **Wallet Management**: View and manage bank and wallet balances.
- **Health Vouchers**: Apply for eligibility, receive health vouchers, and view active voucher details.
- **Payments**: 
  - **Pay Now**: Unified payment flow for Bank, Wallet, and Vouchers.
  - **QR Scan**: Simulate scanning vendor QR codes.
  - **Voucher Redemption**: Validation flow with receipt upload and simulated verification.
- **Credentials**: View verified credentials (profile, health, etc.).
- **Assets**: Track various assets like Agri Warehouse Receipts and Household Gold.

## Tech Stack

This project is built with:

- [Vite](https://vitejs.dev/) - Frontend Tooling
- [React](https://reactjs.org/) - UI Library
- [TypeScript](https://www.typescriptlang.org/) - Type Safety
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [shadcn/ui](https://ui.shadcn.com/) - UI Components
- [Lucide React](https://lucide.dev/) - Icons
- [React Router](https://reactrouter.com/) - Navigation

## Getting Started

### Prerequisites

- Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating) recommended.

### Installation

1. Clone the repository:
   ```sh
   git clone https://github.com/finternet-io/demo-finternet-account.git
   cd demo-finternet-account
   ```

2. Install dependencies:
   ```sh
   npm install
   ```

### Running the App

Start the development server with hot-reload:
```sh
npm run dev
```

The application will be available at `http://localhost:8080/`.

### Building for Production

To build the application for production:
```sh
npm run build
```

To preview the production build locally:
```sh
npm run preview
```
