# ARQVE - Mobile Fashion App

A minimal, chic fashion app built with React Native and Expo.

## Features

- **5-Tab Navigation**: Closet, Lookbook, Fit, Voyage, Pack
- **AI Stylist**: OpenAI-powered outfit recommendations (Voyage tab)
- **Weather Integration**: Open-Meteo weather data for trip planning
- **Minimal Design**: Black/white aesthetic with clean typography

## Setup

1. Install dependencies:
   ```bash
   yarn install
   ```

2. Create `.env` file with your OpenAI API key:
   ```bash
   cp .env.example .env
   # Edit .env and add: OPENAI_API_KEY=sk-your-key-here
   ```
   
   **Note**: If no OpenAI key is provided, the app will fallback to Emergent Universal LLM Key for testing.

3. Start the development server:
   ```bash
   yarn start
   # or
   npx expo start
   ```

## Building for iOS

1. Install EAS CLI:
   ```bash
   npm install -g @expo/eas-cli
   ```

2. Add your OpenAI API key to EAS secrets:
   ```bash
   eas secret:create --name OPENAI_API_KEY --value sk-your-key-here
   ```

3. Build for iOS:
   ```bash
   eas build -p ios
   ```

4. Submit to TestFlight:
   ```bash
   eas submit -p ios
   ```

## Tech Stack

- **React Native + Expo**: Cross-platform mobile development
- **TypeScript**: Type safety and better developer experience
- **Expo Router**: File-based routing with tabs
- **React Native Dotenv**: Environment variable management

## Services

- **OpenAI**: AI stylist chat (gpt-4o-mini)
- **Open-Meteo**: Weather data (no API key required)

## App Structure

```
app/
├── _layout.tsx          # Tab navigation
├── closet.tsx           # Digital closet management
├── lookbook.tsx         # Look creation
├── fit.tsx              # Weekly outfit planning
├── voyage.tsx           # Trip planning with AI + weather
└── pack.tsx             # Packing list with checkboxes

src/
├── theme.ts             # Design tokens
├── components/          # Reusable UI components
│   ├── Card.tsx
│   ├── Button.tsx
│   └── SectionHeader.tsx
└── services/            # API integrations
    ├── openai.ts        # AI stylist chat
    └── weather.ts       # Weather data
```

## Design System

- **Colors**: White background, black foreground, minimal palette
- **Typography**: System fonts with high contrast
- **Spacing**: 8pt grid (8, 16, 24, 32px)
- **Radius**: 20px for cards and buttons