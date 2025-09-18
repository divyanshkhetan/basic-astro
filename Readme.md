# Basic Astro - Horoscope & Journal App

A modern React Native application built with Expo that provides daily horoscopes for all zodiac signs and includes a personal journaling feature. The app features a clean, minimal design with smooth navigation and local data persistence.

## 🌟 Features

- **Daily Horoscopes**: Get personalized horoscope readings for all 12 zodiac signs
- **Interactive Zodiac Selection**: Choose your sign via dropdown or tap on zodiac cards
- **Detailed Horoscope Data**: Includes lucky colors, lucky numbers, and compatibility information
- **Personal Journal**: Write, save, and manage your daily journal entries
- **Local Storage**: All journal entries are stored locally using AsyncStorage
- **Modern UI**: Clean, minimal design with responsive typography and smooth animations
- **Cross-Platform**: Works on iOS, Android, and Web

## 📱 Screenshots

<p align="center">
  <img src="https://github.com/user-attachments/assets/abd79fee-db55-4212-b25a-4f787dbaf16b" alt="Journal Entry View" width="30%" />
  <img src="https://github.com/user-attachments/assets/dd1c2f36-8936-4c88-a0c3-f2e0863208b4" alt="Journal Screen" width="30%" />
  <img src="https://github.com/user-attachments/assets/a30b5c4c-967d-4e25-8c58-67916c977f73" alt="Home Screen" width="30%" />
</p>

<p align="center">
  <img src="https://github.com/user-attachments/assets/e2968d0c-5506-4dbf-beeb-4a43bf6cd2ae" alt="Zodiac Selection" width="30%" />
  <img src="https://github.com/user-attachments/assets/8c4535ec-0637-4055-a677-ce13d00bcca9" alt="Horoscope Details" width="30%" />
</p>



## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI (`npm install -g @expo/cli`)
- iOS Simulator (for iOS development) or Android Studio (for Android development)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Horoscope-task
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Run on specific platforms:
```bash
# iOS
npm run ios

# Android
npm run android

# Web
npm run web
```

## 📱 App Structure

### Navigation
The app uses React Navigation with a stack navigator containing two main screens:
- **Home Screen**: Displays horoscopes for all zodiac signs
- **Journal Screen**: Personal journaling interface

### Key Components

#### Home Screen Features
- **Header**: App branding and navigation
- **Dropdown Selection**: Quick zodiac sign selection
- **Zodiac Cards**: Interactive cards for each zodiac sign
- **Horoscope Display**: Detailed horoscope information with additional data

#### Journal Screen Features
- **Journal Header**: Screen title and navigation
- **Text Input**: Rich text input for journal entries
- **Journal Cards**: Display and manage saved entries
- **Local Storage**: Persistent data storage

## 🏗️ Project Structure

```
Horoscope-task/
├── App.js                          # Main app entry point
├── app.json                        # Expo configuration
├── index.js                        # App registration
├── package.json                    # Dependencies and scripts
├── tsconfig.json                   # TypeScript configuration
├── node_modules/                   # Dependencies
└── src/
    ├── components/                 # Reusable UI components
    │   ├── Dropdown/
    │   │   ├── Dropdown.tsx       # Custom dropdown component
    │   │   └── index.ts           # Component export
    │   ├── Footer/
    │   │   ├── Footer.tsx         # Footer component
    │   │   ├── index.ts           # Component export
    │   │   └── styles.ts          # Footer styles
    │   ├── Header/
    │   │   ├── Header.tsx         # Header component
    │   │   ├── index.tsx          # Component export
    │   │   └── styles.ts          # Header styles
    │   ├── HoroScope/
    │   │   ├── HoroScope.tsx      # Main horoscope component
    │   │   ├── index.ts           # Component export
    │   │   └── styles.ts          # Horoscope styles
    │   ├── JournalCard/
    │   │   ├── JournalCard.tsx    # Journal entry display component
    │   │   ├── index.ts           # Component export
    │   │   └── styles.ts          # Journal card styles
    │   ├── JournalHeader/
    │   │   ├── JournalHeader.tsx  # Journal screen header
    │   │   ├── index.ts           # Component export
    │   │   └── styles.ts          # Header styles
    │   └── JournalInput/
    │       ├── JournalInput.tsx   # Journal text input component
    │       ├── index.ts           # Component export
    │       └── styles.ts          # Input styles
    ├── config/
    │   └── horoscopeConfig.ts     # Horoscope data configuration
    ├── constants/
    │   └── constants.ts           # App constants and zodiac signs
    ├── navigation/
    │   └── navigation.tsx         # Navigation configuration
    ├── screens/
    │   ├── Home/
    │   │   ├── HomeScreen.tsx     # Main home screen
    │   │   ├── index.ts           # Screen export
    │   │   └── styles.ts          # Home screen styles
    │   └── Journal/
    │       ├── JournalScreen.tsx  # Journal screen
    │       ├── index.ts           # Screen export
    │       └── styles.ts          # Journal screen styles
    ├── services/
    │   ├── horoscopeService.ts    # Horoscope data service
    │   ├── journalService.ts      # Journal data persistence service
    │   └── notificationService.ts # Notification service (future use)
    └── utils/
        ├── common.ts              # Common utility functions
        └── theme.ts               # Theme configuration and styling
```

## 🎨 Design System

### Color Palette
- **Primary**: Clean blue tones (#64748b)
- **Secondary**: Soft neutral tones (#78716c)
- **Accent**: Warm orange (#f97316)
- **Semantic**: Success, warning, and error colors
- **Light/Dark**: Complete theme support

### Typography
- Responsive font sizing using screen width normalization
- Font weights from light (300) to extrabold (800)
- Consistent line heights and spacing

### Components
- Modular component architecture
- Consistent styling patterns
- Reusable UI elements
- TypeScript interfaces for type safety

## 🔧 Technical Details

### Dependencies
- **React Native**: 0.79.6
- **React**: 19.0.0
- **Expo**: ~53.0.22
- **Navigation**: @react-navigation/native
- **Storage**: @react-native-async-storage/async-storage
- **Icons**: @expo/vector-icons
- **TypeScript**: ~5.8.3

### Key Features
- **TypeScript**: Full type safety throughout the application
- **Responsive Design**: Adapts to different screen sizes
- **Local Storage**: Persistent journal entries using AsyncStorage
- **Modern Navigation**: Stack-based navigation with smooth transitions
- **Component Architecture**: Modular, reusable components

## 📊 Data Structure

### Horoscope Data
```typescript
interface HoroscopeData {
  sign: string;
  horoscope: string;
  luckyNumbers: number[];
  luckyColor: string;
  compatibility: string;
}
```

### Journal Entry
```typescript
interface JournalEntry {
  id: string;
  content: string;
  date: Date;
}
```

## 🚀 Development

### Available Scripts
- `npm start`: Start Expo development server
- `npm run ios`: Run on iOS simulator
- `npm run android`: Run on Android emulator
- `npm run web`: Run on web browser

### Code Style
- TypeScript for type safety
- Functional components with hooks
- Consistent naming conventions
- Modular file organization

## 📱 Platform Support

- **iOS**: Full support with native features
- **Android**: Full support with adaptive icons
- **Web**: Responsive web application

## 🔮 Horoscope Data

The app includes comprehensive horoscope data for all 12 zodiac signs:
- Aries, Taurus, Gemini, Cancer, Leo, Virgo
- Libra, Scorpio, Sagittarius, Capricorn, Aquarius, Pisces

Each sign includes:
- Daily horoscope reading
- Lucky numbers
- Lucky color
- Compatibility information

## 📝 Journal Features

- **Write Entries**: Rich text input for journal entries
- **Save Locally**: All entries stored using AsyncStorage
- **View History**: Browse all saved journal entries
- **Delete Entries**: Remove unwanted entries with confirmation
- **Date Tracking**: Automatic date stamping for each entry

## 🎯 Future Enhancements

- Push notifications for daily horoscopes
- User authentication and cloud sync
- Social sharing features
- Additional horoscope time periods (weekly, monthly)
- Custom themes and personalization
- Export journal entries

## 📄 License

This project is private and proprietary.

## 🤝 Contributing

This is a private project. For any questions or suggestions, please contact the development team.

---

**Basic Astro** - Discover your daily horoscope and journal your thoughts in a beautiful, modern interface.
