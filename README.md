# EchoNote

EchoNote is a secure, admin-only audio transcription dashboard. It allows you to upload short audio clips (MP3/WAV) and processes them securely to generate accurate text transcripts. To ensure privacy and security, the raw audio files are never persisted—only the final text transcript is saved to the database.

## Features

- **Secure Access**: Single-admin login system to protect sensitive transcripts.
- **Audio Processing**: Fast and accurate transcription for MP3 and WAV files (up to 150 seconds).
- **Zero Persistence**: Audio files are discarded immediately after processing; only text is stored.
- **Modern Interface**: A highly polished, sleek dark mode UI built with Tailwind CSS.
- **Historical Archive**: Easily browse and search through past transcripts in reverse chronological order.

## Tech Stack

- **Frontend**: Next.js (App Router), React, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: Better Auth

## Local Development

To run EchoNote locally, follow these steps:

1. **Clone and Install dependencies**
   ```bash
   npm install
   ```

2. **Environment Variables**
   Create a `.env` file based on `.env.example` and fill in your specific configuration details (Database URL, API Keys, etc.).

3. **Database Setup**
   Push the schema to your PostgreSQL database and seed the initial admin account:
   ```bash
   npm run db:push
   npm run db:seed
   ```

4. **Start the Development Server**
   ```bash
   npm run dev
   ```
   
Open [http://localhost:3000](http://localhost:3000) in your browser to view the application. You can log in using the default admin credentials specified in your environment setup.
