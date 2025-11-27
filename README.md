# Skill Connect

A comprehensive web application connecting skilled workers with business communities.

## Features

- **User Authentication**: Login and registration system
- **Role-Based Access**: Job Seeker and Job Provider profiles
- **Profile Management**: Complete profile setup with verification
- **Location-Based Job Search**: Interactive map showing job opportunities
- **AI Features**: Job suggestions, chatbot, and AI poster creation
- **Payment System**: ₹49 premium unlock with Google Pay integration
- **Responsive Design**: Works on all devices

## Project Structure

```
├── index.html                      # Login page
├── register.html                   # Registration page
├── role-selection.html             # Role selection (Job Seeker/Provider)
├── job-seeker-registration.html    # Job seeker profile form
├── job-provider-registration.html  # Job provider profile form
├── home.html                       # Main dashboard
├── location-map.html               # Interactive job map
├── profile.html                    # User profile view/edit
├── payment.html                    # Payment page
├── css/
│   ├── styles.css                 # Global styles
│   ├── login.css                  # Login page styles
│   ├── register.css               # Registration page styles
│   ├── registration.css           # Registration form styles
│   └── home.css                   # Home page styles
├── js/
│   ├── storage.js                 # localStorage management
│   ├── auth.js                    # Authentication logic
│   ├── main.js                    # Utility functions
│   ├── payment.js                 # Payment processing
│   └── map.js                     # Google Maps integration
└── assets/                        # Uploaded files storage

```

## Setup Instructions

1. **Open the website**: Simply open `index.html` in a web browser
   - No server setup required for basic functionality
   - All data is stored in browser's localStorage

2. **Google Maps API (Optional)**:
   - For map functionality, you need a Google Maps API key
   - Get your API key from [Google Cloud Console](https://console.cloud.google.com/)
   - Replace `YOUR_API_KEY` in `location-map.html` with your actual API key

3. **Payment Integration**:
   - Currently uses simulated payment processing
   - For production, integrate with a real payment gateway (Razorpay, Stripe, etc.)
   - Google Pay API integration is included but requires proper setup

## Usage

### For Job Seekers:
1. Register/Login with email and password
2. Select "Job Seeker" role
3. Complete profile with:
   - Profession, education, location, address
   - Aadhar number
   - Skills
   - Resume upload
   - About me section
4. Verify profile
5. Pay ₹49 to unlock premium features
6. Browse jobs on map and get AI suggestions

### For Job Providers:
1. Register/Login with email and password
2. Select "Job Provider" role
3. Complete business profile with:
   - Business address
   - Job type offered
   - Hiring mode (full-time/part-time/contract)
   - Contact information
4. Verify profile
5. Pay ₹49 to unlock premium features
6. Post jobs and create AI posters

## Features Breakdown

### Authentication
- Email/password login
- Role-based registration
- Session management
- Profile verification

### Job Seeker Features
- Complete profile setup
- Skills management
- Resume upload (stored as base64)
- View available jobs on map
- AI-powered job suggestions (premium)

### Job Provider Features
- Business profile setup
- Job posting (can add sample jobs for demo)
- AI poster creation (premium)
- Contact management

### Premium Features (After ₹49 payment)
- AI-powered job suggestions
- Priority visibility
- Smart chatbot access
- AI poster creation
- Multiple language support
- Advanced search filters
- Ad-free experience

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Storage**: localStorage (browser-based)
- **Maps**: Google Maps JavaScript API
- **Payment**: Google Pay API / Simulated payment

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Notes

- All data is stored in browser's localStorage (client-side only)
- For production, implement a proper backend API and database
- Resume uploads are limited by browser storage capacity
- Google Maps requires an active API key for map functionality
- Payment processing is simulated for demo purposes

## Future Enhancements

- Backend API integration
- Database storage (instead of localStorage)
- Real payment gateway integration
- Email notifications
- Real-time chat functionality
- Mobile app version

## License

This project is created for demonstration purposes.




