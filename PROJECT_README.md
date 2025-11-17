# EKICK - Event Discovery & Management App

A comprehensive React Native event discovery and management application with dual-mode functionality (User/Organizer switching), featuring a curated home feed, detailed event pages with integrated media and forums, profile management, and location-based event discovery.

## 📋 Features

### Core Features
- **Home Screen**: Featured event carousel, category tiles, recommendations, top organizers
- **Event Discovery**: Map view, list view, category filtering, distance-based search
- **Event Details**: Comprehensive event information with media gallery, ticketing, reviews, and community discussions
- **Ticket Management**: QR code display, wallet integration, ticket history
- **User Profile**: Event history, favorites, media uploads, reviews
- **Settings**: Dark/Light theme toggle, 4 accent color options, notification preferences
- **User/Organizer Mode**: Seamless switching between user and organizer modes

### Organizer Features
- **Dashboard**: Stats overview, event management, revenue tracking
- **Ticket Scanner**: QR code scanning with real-time check-in tracking
- **Event Analytics**: Sales tracking, revenue monitoring, attendee insights

### Community Features
- **Forum/Discussions**: Event-specific threads, Q&A section, announcements
- **Media Gallery**: User-uploaded photos and videos with likes and comments
- **Reviews & Ratings**: Event reviews with star ratings and helpful votes

## 🎨 Design System

### Theme Colors
**Dark Theme (Default)**
- Primary Background: `#131324`
- Secondary Background: `#1e1e36`
- Text Primary: `#ffffff`
- Text Secondary: `#a0a0a0`

**Light Theme**
- Primary Background: `#f5f5f5`
- Secondary Background: `#ffffff`
- Text Primary: `#131324`
- Text Secondary: `#666666`

### Accent Colors (User-Switchable)
- Deep Olive Green: `#30382f`
- Vibrant Purple: `#a02aee`
- Soft Coral: `#e87a64`
- Deep Burgundy: `#552834`

## 🏗️ Project Structure

```
src/
├── screens/
│   ├── HomeScreen.js                 # Featured carousel, event discovery
│   ├── EventDetailsScreen.js          # Comprehensive event information
│   ├── DiscoverScreen.js              # Map and list view with filters
│   ├── TicketsScreen.js               # User's tickets and RSVPs
│   ├── ProfileScreen.js               # User profile with tabs
│   ├── SettingsScreen.js              # App configuration and preferences
│   ├── MoreScreen.js                  # Additional options hub
│   ├── ForumScreen.js                 # Event discussions and Q&A
│   ├── OrganizerDashboardScreen.js    # Organizer stats and management
│   └── TicketScannerScreen.js         # QR code scanning for organizers
│
├── components/
│   └── index.js                       # Reusable UI components
│       - Button (multiple variants)
│       - Card (elevated, outlined, filled)
│       - TextField
│       - Badge
│       - Rating
│       - Chip
│       - Divider
│       - LoadingSkeletons
│
├── context/
│   ├── ThemeContext.js                # Dark/light theme and accent colors
│   └── AuthContext.js                 # User authentication and mode switching
│
├── navigation/
│   └── RootNavigator.js               # React Navigation setup
│
├── utils/
│   ├── typography.js                  # Centralized typography system
│   └── mockData.js                    # Comprehensive mock data
│
├── api/
│   └── (API integration layer - to be implemented)
│
└── store/
    └── (Redux/Zustand state management - to be implemented)
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm
- Expo CLI: `npm install -g expo-cli`
- iOS Simulator or Android Emulator (or physical device)

### Installation

1. **Install Dependencies**
```bash
cd /workspaces/EKICK
npm install
```

2. **Install Expo Modules**
```bash
expo install
```

3. **Start the Development Server**
```bash
npm start
```

4. **Run on Platform**
```bash
# iOS
npm run ios

# Android
npm run android

# Web
npm run web
```

## 📱 Screen Navigation

### Bottom Tab Navigation (5 tabs)
1. **Home** - Featured events and recommendations
2. **Discover** - Map and filtered event list
3. **Tickets** - User's tickets and RSVPs
4. **Profile** - User profile and history
5. **More** - Additional options and settings

### Stack Navigation
- Home → Event Details → Forum
- Discover → Event Details
- Profile → Settings
- More → Settings/Profile

## 🎯 Component Architecture

### Typography System (`utils/typography.js`)
Centralized text styles for consistent UI:
- Display styles (large, medium, small)
- Headings (h1-h5)
- Body text (large, medium, small)
- Labels (large, medium, small)
- Button styles
- Captions and overlines

### Reusable Components (`components/index.js`)
- **Button**: Primary, secondary, outline, text variants with small/medium/large sizes
- **Card**: Elevated, outlined, filled variants
- **Badge**: Multiple color variants
- **Rating**: 5-star display
- **Chip**: Category and filter chips
- **TextField**: Input with label and error support
- **Divider**: Horizontal and vertical dividers
- **LoadingSkeletons**: Placeholder animations

### Theme Context (`context/ThemeContext.js`)
- Theme switching (dark/light)
- Accent color selection (4 options)
- Persistent storage with AsyncStorage
- Hook: `useTheme()`

### Auth Context (`context/AuthContext.js`)
- User login/signup
- Mode switching (user/organizer)
- User profile management
- Persistent storage with AsyncStorage
- Hook: `useAuth()`

## 📊 Mock Data

The app includes comprehensive mock data for:
- **5 Featured Events** with full details (images, tickets, reviews, forum threads)
- **8 Event Categories** with event counts
- **4 Top Organizers** with verified badges
- **User Profile** with stats and activity
- **User Tickets** with QR codes and statuses
- **Forum Threads** with replies and discussions
- **Media Gallery** with user uploads
- **Organizer Dashboard** with stats and activity feed

Access via: `utils/mockData.js`

## 🎨 Customization

### Change Theme
```javascript
import { useTheme } from './src/context/ThemeContext';

const { toggleTheme, isDark } = useTheme();
toggleTheme(); // Switch between dark and light
```

### Change Accent Color
```javascript
import { ACCENT_COLORS, useTheme } from './src/context/ThemeContext';

const { updateAccentColor } = useTheme();
updateAccentColor(ACCENT_COLORS.CORAL);
```

### Switch User/Organizer Mode
```javascript
import { useAuth } from './src/context/AuthContext';

const { switchMode, mode } = useAuth();
switchMode('organizer'); // or 'user'
```

## 🔄 State Management (To Be Implemented)

Current: Context API with AsyncStorage
Future: Redux or Zustand integration for:
- Event data caching
- User interactions (favorites, reviews)
- Real-time forum updates
- Offline queue for uploads

## 🔗 API Integration (To Be Implemented)

Planned API endpoints:
- Authentication (login, signup, social auth)
- Events (list, search, filter, details)
- Tickets (purchase, validation, wallet)
- Users (profile, followers, activity)
- Forum (threads, comments, likes)
- Media (upload, gallery)
- Organizer (dashboard, scanner, analytics)

## 📸 Screenshots

All screens are fully functional with mock data:
- ✅ Home Screen - Carousel, sections, categories
- ✅ Event Details - Comprehensive information
- ✅ Tickets - QR display and management
- ✅ Profile - Tabs and statistics
- ✅ Settings - Theme and preferences
- ✅ Discover - Map and filters
- ✅ Forum - Discussions and threads
- ✅ Organizer Dashboard - Stats and management
- ✅ Ticket Scanner - QR scanning simulation

## 🛠️ Development

### Adding a New Screen
1. Create component in `src/screens/NewScreen.js`
2. Import in `src/screens/index.js`
3. Add to navigation in `src/navigation/RootNavigator.js`

### Customizing Typography
Edit `src/utils/typography.js` to modify text styles globally

### Adding New Components
Create in `src/components/NewComponent.js` and export from `src/components/index.js`

## 📦 Dependencies

### Core
- `expo` - React Native framework
- `react-native` - Mobile development
- `react` - UI library

### Navigation
- `@react-navigation/native` - Navigation framework
- `@react-navigation/bottom-tabs` - Tab navigation
- `@react-navigation/stack` - Stack navigation
- `react-native-screens` - Native navigation
- `react-native-safe-area-context` - Safe area handling
- `react-native-gesture-handler` - Gesture support
- `react-native-reanimated` - Animations

### Storage & State
- `@react-native-async-storage/async-storage` - Local storage
- `redux` & `react-redux` - State management (optional)
- `zustand` - State management (optional)

### Features
- `expo-camera` - Camera access
- `expo-image-picker` - Image selection
- `expo-location` - Location services
- `expo-media-library` - Media access
- `react-native-maps` - Map display
- `react-native-fast-image` - Image optimization
- `axios` - HTTP client

## 🐛 Known Issues

None at this time. All screens are functional with mock data.

## 🚦 Next Steps

1. Implement API integration layer
2. Add Redux/Zustand for state management
3. Implement authentication flows
4. Add camera and location permissions
5. Implement real-time features (websockets for forum)
6. Add payment processing for tickets
7. Implement media upload to cloud storage
8. Add push notifications
9. Add deep linking for event sharing
10. Performance optimization and testing

## 📝 License

Proprietary - EKICK Event Discovery Platform

## 👥 Team

Built with comprehensive React Native best practices and modern app architecture.

---

**Version**: 1.0.0
**Last Updated**: November 17, 2025
**Status**: Development Complete - MVP Ready for API Integration
