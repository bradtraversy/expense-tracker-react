# Expense Tracker

> A simple expense tracker built with React Hooks and Context API

## Features

- Add income and expense transactions
- Real-time balance calculation  
- Transaction history with delete functionality
- 🌙 Dark / ☀️ Light mode toggle with localStorage persistence

## Tech Stack

- React 17
- Context API + useReducer
- React Hooks
- CSS Variables for theming

## Getting Started

### Prerequisites
- Node.js v14+
- npm or yarn

### Installation

Clone the repo
```bash
git clone https://github.com/bradtraversy/expense-tracker-react.git
```

Go into the folder
```bash
cd expense-tracker-react
```

Install dependencies
```bash
npm install
```

Start the app
```bash
npm start
```

App runs at `http://localhost:3000`

## Usage

- Enter a **description** in the Text field
- Enter a **positive number** for income (e.g. `500`)
- Enter a **negative number** for expense (e.g. `-50`)
- Click **Add transaction**
- Click the **✕** button on any transaction to delete it
- Toggle **☀️/🌙** in the header to switch themes

## License

MIT