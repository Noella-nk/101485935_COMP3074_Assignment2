# COMP3074 Assignment 2 – React Native Pay Calculator

## Student Information

- **Name:** Noela Kabundi
- **Student ID:** 101485935
- **Course:** COMP3074
- **Assignment:** Assignment 2

## Project Description

This project is a React Native Pay Calculator application developed using TypeScript. It allows users to calculate their regular pay, overtime pay, total pay, and estimated tax based on their hours worked, hourly rate, and tax percentage.

The application includes a main calculator screen and an About screen accessible through a navigation drawer.

## Features

- Calculate regular pay for up to 40 working hours.
- Calculate overtime pay for hours exceeding 40, at 1.5 times the hourly rate.
- Calculate total pay.
- Calculate tax based on regular pay.
- Validate empty and invalid numeric inputs.
- Navigate between the Pay Calculator and About screens using a navigation drawer.
- Display student information on the About screen.

## Calculation Rules

The application follows these calculation rules:

**Regular Pay**

- For 40 hours or less: Hours Worked × Hourly Rate.
- For more than 40 hours: 40 × Hourly Rate.

**Overtime Pay**

- For 40 hours or less: $0.
- For more than 40 hours: (Hours Worked − 40) × Hourly Rate × 1.5.

**Total Pay**

Total Pay = Regular Pay + Overtime Pay

**Tax**

Tax = Regular Pay × (Tax Percentage ÷ 100)

## Technologies Used

- React Native
- TypeScript
- JavaScript
- React Navigation
- React Native Gesture Handler
- React Native Reanimated
- Android Studio
- Android Emulator
- Git and GitHub

## Project Structure

```text
101485935_COMP3074_A2/
├── android/
├── src/
│   └── screens/
│       ├── AboutScreen.tsx
│       └── MainScreen.tsx
├── App.tsx
├── babel.config.js
├── index.js
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

Before running the application, make sure you have installed:

- Node.js and npm
- JDK 17
- Android Studio
- Android SDK
- Android Emulator

### Step 1: Clone the Repository

```bash
git clone https://github.com/Noella-nk/101485935_COMP3074_Assignment2.git
```

Navigate into the project directory:

```bash
cd 101485935_COMP3074_A2
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Start Metro

```bash
npm start
```

### Step 4: Run the Android Application

Open a second terminal in the project directory and run:

```bash
npm run android
```

The application will build and launch on the connected Android emulator or device.

## Testing

The application was tested using an Android emulator.

The following scenarios were verified:

| Test | Input | Expected Result |
|---|---|---|
| Overtime calculation | 45 hours, $20/hour, 15% tax | Regular: $800, Overtime: $150, Total: $950, Tax: $120 |
| Regular hours | 40 hours, $20/hour, 15% tax | Regular: $800, Overtime: $0, Total: $800, Tax: $120 |
| Empty inputs | All fields empty | Validation message displayed |
| Invalid inputs | Negative hours | Invalid input rejected |
| About screen | Select About from drawer | Student information displayed |
| Navigation | Return from About | Pay Calculator screen displayed |

## GitHub Repository

[101485935_COMP3074_Assignment2](https://github.com/Noella-nk/101485935_COMP3074_Assignment2)

## Author

**Noela Kabundi**  
Student ID: 101485935  
George Brown Polytechnic  
COMP3074 – Assignment 2
