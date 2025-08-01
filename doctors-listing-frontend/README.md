# DoctorApp Frontend

A modern, responsive Next.js frontend for a Doctor Appointment System built with TypeScript, Tailwind CSS, and React Hook Form.

## Features

- 🔐 **Authentication System**: Login, register, and logout functionality with JWT
- 👨‍⚕️ **Doctor Listing**: Browse and search doctors by specialty
- 📅 **Appointment Booking**: Book appointments with available time slots
- 📱 **Responsive Design**: Mobile-first design with Tailwind CSS
- 🎯 **Type Safety**: Full TypeScript support with proper interfaces
- ⚡ **Modern Stack**: Next.js 15 with App Router
- 🔄 **Real-time Updates**: Optimistic UI updates and loading states

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Forms**: React Hook Form + Zod validation
- **Icons**: Lucide React
- **State Management**: React Context API
- **HTTP Client**: Fetch API with custom wrapper

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── doctors/           # Doctor listing and detail pages
│   ├── appointments/      # User appointments page
│   ├── login/            # Authentication pages
│   ├── register/
│   └── layout.tsx        # Root layout with providers
├── components/           # Reusable components
│   ├── ui/              # Base UI components
│   ├── auth/            # Authentication components
│   ├── layout/          # Layout components
│   └── DoctorCard.tsx   # Doctor display component
├── hooks/               # Custom React hooks
│   └── useAuth.ts       # Authentication hook
├── lib/                 # Utility functions and API
│   ├── api.ts          # API service layer
│   └── utils.ts        # Utility functions
└── types/              # TypeScript type definitions
    └── index.ts        # Application types
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Backend API running on `http://localhost:3000`

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd doctors-listing-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
echo "NEXT_PUBLIC_API_URL=http://localhost:3000" > .env.local
```

4. Start the development server:
```bash
npm run dev
```

5. Open [http://localhost:3001](http://localhost:3001) in your browser.

## API Integration

The frontend integrates with a NestJS backend providing the following endpoints:

- `GET /doctors` - Get all doctors
- `GET /doctors/:id` - Get doctor details
- `GET /doctors/:id/availability` - Get doctor availability
- `POST /appointments` - Create appointment (requires JWT)
- `GET /appointments/me` - Get user appointments (requires JWT)
- `POST /auth/login` - User login
- `POST /auth/register` - User registration
- `POST /auth/logout` - User logout

## Key Components

### Authentication
- **AuthProvider**: Context provider for authentication state
- **useAuth**: Custom hook for auth operations
- **LoginForm/RegisterForm**: Authentication forms with validation

### Doctor Management
- **DoctorCard**: Reusable card component for doctor display
- **DoctorDetailPage**: Individual doctor page with availability
- **AppointmentForm**: Booking form with date/time selection

### UI Components
- **Button**: Reusable button with variants and loading states
- **Input**: Form input with icon support and validation
- **Card**: Card layout component
- **LoadingSpinner**: Loading indicator

## Features in Detail

### Authentication Flow
1. User registers/logs in
2. JWT token stored in localStorage
3. Token automatically included in API requests
4. Protected routes redirect to login if not authenticated

### Doctor Discovery
1. Browse all available doctors
2. Search by name, specialty, or email
3. Filter by specialty
4. View detailed doctor information

### Appointment Booking
1. Select doctor and view availability
2. Choose date and time slot
3. Book appointment with confirmation
4. View booking history

## Development

### Code Style
- TypeScript strict mode enabled
- ESLint configuration for code quality
- Prettier for code formatting
- Component-based architecture

### State Management
- React Context for global auth state
- Local state for component-specific data
- Optimistic updates for better UX

### Error Handling
- Comprehensive error boundaries
- User-friendly error messages
- Retry mechanisms for failed requests

## Deployment

### Build for Production
```bash
npm run build
npm start
```

### Environment Variables
- `NEXT_PUBLIC_API_URL`: Backend API URL

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
