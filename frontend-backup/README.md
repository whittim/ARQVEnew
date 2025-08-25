# ARQVE - Mobile Fashion App

A minimal, chic fashion app built with React Native and Expo.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and yarn
- Expo CLI: `npm install -g @expo/eas-cli`
- iOS development environment (for building)

### Development Setup

1. **Install dependencies:**
   ```bash
   yarn install
   ```

2. **Configure environment variables:**
   ```bash
   cp .env.example .env
   # Edit .env and add your OpenAI API key:
   # OPENAI_API_KEY=sk-proj-your-key-here
   ```
   
   **Note:** If no OpenAI key is provided, the app will automatically use Emergent Universal LLM Key for local testing.

3. **Start development server:**
   ```bash
   npx expo start --clear
   ```

### 📱 Building for iOS (TestFlight)

1. **Set up EAS secrets:**
   ```bash
   eas secret:create --name OPENAI_API_KEY --value sk-proj-your-key-here
   ```

2. **Build for iOS:**
   ```bash
   eas build -p ios
   ```

3. **Submit to TestFlight:**
   ```bash
   eas submit -p ios
   ```

## ✨ Features

### 5-Tab Navigation
- **Closet**: Digital wardrobe management
- **Lookbook**: Style creation and inspiration  
- **Fit**: Weekly outfit planning (7-day view)
- **Voyage**: AI-powered trip planning with weather integration
- **Pack**: Interactive packing checklist

### Core Integrations
- **AI Stylist**: OpenAI-powered outfit recommendations
- **Weather**: Open-Meteo weather data (no API key required)
- **Direct API**: No backend dependency - all calls direct from mobile app

## 🛠️ Technical Stack

- **React Native + Expo**: Cross-platform mobile development
- **TypeScript**: Type safety and better developer experience  
- **Expo Router**: File-based routing with tabs
- **React Native Dotenv**: Environment variable management
- **Direct API Integration**: OpenAI + Open-Meteo APIs

## 📁 Project Structure

```
app/
├── _layout.tsx          # Tab navigation
├── index.tsx            # Route redirect
├── closet.tsx           # Digital closet management
├── lookbook.tsx         # Look creation
├── fit.tsx              # Weekly outfit planning
├── voyage.tsx           # Trip planning with AI + weather
└── pack.tsx             # Packing list with checkboxes

src/
├── config.ts            # App configuration
├── services/            # API integrations
│   ├── openai.ts        # AI stylist chat
│   └── weather.ts       # Weather data
└── components/          # Reusable UI components (future)
```

## 🎨 Design System

**Minimal ARQVE Aesthetic:**
- Colors: White background (`#FFFFFF`), black foreground (`#111111`)
- Typography: System fonts with high contrast
- Spacing: 8pt grid (8, 16, 24, 32px)
- Radius: 20px for cards and buttons

## 🔑 Environment Variables

**Local Development (.env):**
```bash
OPENAI_API_KEY=sk-proj-your-key-here
```

**Production (EAS Secrets):**
```bash
eas secret:create --name OPENAI_API_KEY --value sk-proj-your-key-here
```

## 🧪 Testing Checklist

### Core Features
- [ ] **Voyage Tab**: Enter "Tokyo" → "Get Weather" → "Ask for Outfit Plan" returns AI response  
- [ ] **Pack Tab**: Tap items to toggle ✅/⭕️ states (persists during session)
- [ ] **Fit Tab**: 7 rows render smoothly, no redbox errors
- [ ] **Navigation**: All 5 tabs switch correctly
- [ ] **Weather**: Different cities return different temperatures

### Error Handling
- [ ] Invalid city name shows appropriate error
- [ ] Missing OpenAI key shows helpful message
- [ ] Network errors handled gracefully

## 📦 Build Configuration

**app.json**: Configured for ARQVE branding with iOS bundle identifier `com.arqve.app`
**eas.json**: Production profile configured to read `OPENAI_API_KEY` from EAS secrets

## 🚀 Deployment

The app is production-ready with:
- ✅ Direct API integration (no backend deployment needed)
- ✅ Environment variable support
- ✅ Error handling and fallbacks
- ✅ EAS build configuration
- ✅ TestFlight ready

**Deployment is as simple as:** `eas build -p ios` 🎉