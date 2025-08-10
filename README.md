# Gambling App

## Overview
This is a gambling app built using the MERN stack (MongoDB, Express, React, Node.js) with Vite for the frontend and Firebase for authentication and database services. The app allows users to sign in securely, manage a wallet, and play a Plinko-style game.

## Features
- **Backend:** Node.js/Express server for handling game logic and wallet management.
- **Frontend:** React, TypeScript, and Vite for a fast and modern UI.
- **Authentication:** Firebase Authentication (Google, Email/Password).
- **Database:** Firebase Firestore for securely storing user balances.
- **Containerization:** Docker and Docker Compose for easy setup and deployment.

## Tech Stack
- **Frontend:** React, TypeScript, Vite
- **Backend:** Node.js, Express
- **Authentication:** Firebase Authentication
- **Database:** Firebase Firestore
- **Containerization:** Docker

## Installation

### Prerequisites
Ensure you have the following installed:
- Node.js (>= 16.0)
- npm or yarn
- Docker and Docker Compose

### Steps to Run the Project

#### 1. Clone the Repository
```sh
git clone https://github.com/yourusername/gambling-app.git
cd gambling-app/main
```

#### 2. Set up Firebase
- Go to the [Firebase Console](https://console.firebase.google.com/) and create a new project.
- **Enable Authentication:** In your Firebase project, go to the "Authentication" section and enable the sign-in methods you want to support (e.g., Email/Password, Google).
- **Set up Firestore:** Go to the "Firestore Database" section and create a new database. Start in "production mode".
- **Get Firebase Client Config:** In your project settings, find your web app's Firebase configuration. Copy these credentials and create a `.env` file in `main/client` with the following content:
  ```
  VITE_FIREBASE_API_KEY=your_api_key
  VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
  VITE_FIREBASE_PROJECT_ID=your_project_id
  VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
  VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
  VITE_FIREBASE_APP_ID=your_app_id
  ```
- **Get Firebase Server Credentials:**
  - In your Firebase project settings, go to the "Service accounts" tab.
  - Click "Generate new private key" and save the resulting JSON file.
  - Rename the file to `firebase-credentials.json` and place it in the `main` directory of this project. **This file is sensitive and should not be committed to version control.**

#### 3. Update Server Configuration
- In `main/server/src/index.ts`, replace `<YOUR_DATABASE_URL>` with your actual Firebase database URL. You can find this in your Firebase project settings.

#### 4. Build and Run with Docker Compose
From the `main` directory, run:
```sh
docker-compose up --build
```
- The client will be available at [http://localhost:5173](http://localhost:5173).
- The server will be running on [http://localhost:3000](http://localhost:3000).


## License
This project is licensed under the MIT License. Feel free to modify and distribute.

## Acknowledgments
- [Firebase](https://firebase.google.com/) for authentication and database services.
- [React](https://reactjs.org/) and [Vite](https://vitejs.dev/) for frontend development.
- [Docker](https://www.docker.com/) for containerization.
