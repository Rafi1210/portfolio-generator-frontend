# 🎨 Professional Resume Generator

A **modern, full-stack web application** built with **React + Vite + TailwindCSS** that enables users to create, customize, and download professional resumes as PDF documents. Features secure authentication via Supabase with email verification and protected routes.

---

## ✨ Key Features

### 🔐 **Secure Authentication**
- **2-Step Email Verification** through Supabase
- Magic link authentication sent directly to user's email
- Automatic session management and persistence
- Protected routes that require authentication
- Seamless logout functionality

### 📄 **Resume Generator**
- Interactive form to input personal information
- Multiple sections: Bio, Experience, Education, Skills, Projects
- **Instant PDF Download** using jsPDF and html2canvas
- Real-time preview of resume layout
- Professional, clean design templates

### 🎯 **Modern UI/UX**
- Glassmorphism design with backdrop blur effects
- Smooth animations and transitions
- Fully responsive (Mobile, Tablet, Desktop)
- Gradient-based color schemes
- Intuitive navigation with visual feedback

### 🛣️ **Smart Routing**
- Client-side routing with React Router v6+
- Protected `/resume` route (login required)
- Dynamic navigation based on auth state
- Automatic redirects for unauthorized access

---

## 🛠️ Tech Stack

| Technology | Purpose | Version |
|------------|---------|---------|
| **React** | Frontend Framework | 18.x |
| **Vite** | Build Tool & Dev Server | 5.x |
| **React Router** | Client-Side Routing | 6.x |
| **TailwindCSS** | Utility-First Styling | 3.x |
| **Supabase** | Backend & Authentication | Latest |
| **jsPDF** | PDF Generation | Latest |
| **html2canvas** | HTML to Canvas Conversion | Latest |

---

## 📸 Screenshots

### Home Page
![Home Page](./public/dashboard.png)

### Resume Builder
![Resume Builder](./public/resume.png)

### Resume Preview
![Resume Preview](./public/preview.png)

### Login Page
![Login Page](./public/login.png)

---

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18 or higher)
- **npm** or **yarn**
- A **Supabase** account (free tier works perfectly)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/resume-generator.git
   cd resume-generator
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup Environment Variables**
   
   Create a `.env` file in the root directory:
   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-public-key
   ```

   **To get your Supabase credentials:**
   - Go to [supabase.com](https://supabase.com)
   - Create a new project (or use existing)
   - Navigate to Settings → API
   - Copy the Project URL and anon/public key

4. **Configure Supabase Authentication**
   
   In your Supabase dashboard:
   - Go to Authentication → Providers
   - Enable Email provider
   - Configure Email Templates (optional)
   - Set Site URL to `http://localhost:5173` for development

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   
   Navigate to [http://localhost:5173](http://localhost:5173)

---

## 📂 Project Structure

```
resume-generator/
│
├── public/
│   ├── dashboard.png          # Home page screenshot
│   ├── resume.png             # Resume builder screenshot
│   ├── preview.png            # Preview screenshot
│   └── login.png              # Login page screenshot
│
├── src/
│   ├── components/            # Reusable UI components
│   │   └── (component files)
│   │
│   ├── lib/
│   │   └── supabaseClient.js  # Supabase configuration & client
│   │
│   ├── pages/
│   │   ├── Home.jsx           # Landing page
│   │   ├── About.jsx          # About page
│   │   ├── Login.jsx          # Login form with Supabase auth
│   │   ├── Register.jsx       # Registration form
│   │   └── ResumeForm.jsx     # Resume builder with PDF export
│   │
│   ├── App.jsx                # Main layout with navigation
│   ├── main.jsx               # Application entry point
│   └── index.css              # Global styles + TailwindCSS
│
├── .env                       # Environment variables (not committed)
├── .gitignore
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

---

## 🔑 Authentication Flow

### Registration Process

1. **User Registration**
   - User navigates to `/register`
   - Enters email and password
   - Clicks "Register" button

2. **Email Verification**
   - Supabase sends a verification email with magic link
   - Email contains: "Confirm your signup"
   - User clicks the confirmation link

3. **Account Activation**
   - Link redirects to your app
   - Session is automatically created
   - User is logged in and redirected

### Login Process

1. **User Login**
   - User navigates to `/login`
   - Enters registered email and password
   - Clicks "Login" button

2. **Session Creation**
   - Supabase validates credentials
   - Creates secure session token
   - Stores session in localStorage

3. **Access Granted**
   - User is redirected to `/resume`
   - Session persists across page refreshes
   - Protected routes are now accessible

### Session Management

```javascript
// Session is checked on app load
useEffect(() => {
  supabase.auth.getSession().then(({ data }) => {
    setSession(data.session);
  });

  // Listen for auth changes
  const { data: listener } = supabase.auth.onAuthStateChange((_event, sess) => {
    setSession(sess);
  });

  return () => listener.subscription.unsubscribe();
}, []);
```

### Route Protection

```javascript
// Protect /resume route
useEffect(() => {
  if (location.pathname === '/resume' && !session) {
    navigate('/login');
  }
}, [location, session, navigate]);
```

---

## 📋 Usage Guide

### Step 1: Register Your Account

1. Click "Register" in the navigation bar
2. Enter your email address
3. Create a secure password (min. 6 characters)
4. Click "Create Account"
5. Check your email inbox

### Step 2: Verify Your Email

1. Open the email from Supabase
2. Click on "Confirm your mail" link
3. You'll be redirected back to the app
4. You're now logged in!

### Step 3: Create Your Resume

1. Navigate to "Resume Generator"
2. Fill in your information:
   - Personal Details (Name, Email, Phone)
   - Professional Summary
   - Work Experience
   - Education
   - Skills
   - Projects
3. Review your entries

### Step 4: Download as PDF

1. Click "Generate PDF" button
2. PDF is automatically created
3. Download starts immediately
4. Save to your device

### Step 5: Manage Your Session

- Your session persists across browser refreshes
- Click "Logout" to end your session
- You'll be redirected to the login page

---

## 🎯 Core Features Explained

### 1. PDF Generation

The app uses **jsPDF** and **html2canvas** to convert your resume HTML into a downloadable PDF:

```javascript
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const handleDownloadPDF = async () => {
  const element = document.getElementById('resume-preview');
  const canvas = await html2canvas(element);
  const imgData = canvas.toDataURL('image/png');
  
  const pdf = new jsPDF('p', 'mm', 'a4');
  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = pdf.internal.pageSize.getHeight();
  
  pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
  pdf.save('resume.pdf');
};
```

### 2. Protected Routes

Routes that require authentication are protected:

```javascript
// Only accessible when logged in
{session && (
  <Link to="/resume">Resume Generator</Link>
)}

// Redirect if not authenticated
useEffect(() => {
  if (location.pathname === '/resume' && !session) {
    navigate('/login');
  }
}, [location, session]);
```

### 3. Supabase Integration

**Configuration** (`src/lib/supabaseClient.js`):
```javascript
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
```

**Registration**:
```javascript
const { data, error } = await supabase.auth.signUp({
  email,
  password
});
```

**Login**:
```javascript
const { data, error } = await supabase.auth.signInWithPassword({
  email,
  password
});
```

**Logout**:
```javascript
await supabase.auth.signOut();
```

---

## 🎨 UI Components

### Navigation Bar
- Glassmorphism effect with backdrop blur
- Dynamic auth buttons (Login/Register or Logout)
- Responsive mobile menu
- Smooth scroll animations

### Form Inputs
- Styled with TailwindCSS utilities
- Focus states with ring effects
- Icon integration for better UX
- Real-time validation

### Buttons
- Gradient backgrounds
- Hover scale effects
- Shadow animations
- Loading states

---

## 🔒 Security Features

- ✅ Email verification required for new accounts
- ✅ Secure password storage (handled by Supabase)
- ✅ Session tokens stored securely
- ✅ Protected routes with automatic redirects
- ✅ HTTPS enforced in production
- ✅ Environment variables for sensitive data

---

## 🚢 Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

### Deploy to Vercel

```bash
npm i -g vercel
vercel
```

### Deploy to Netlify

```bash
npm run build
# Then drag & drop the dist folder to Netlify
```

### Environment Variables in Production

Make sure to add your environment variables in your hosting platform:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

---

## 🐛 Troubleshooting

### Email not received?

- Check spam/junk folder
- Verify email provider settings in Supabase
- Confirm Site URL is correct in Supabase settings

### Session not persisting?

- Clear browser cache and localStorage
- Check if Supabase URL is correct
- Verify anon key is properly set

### PDF not generating?

- Ensure all required fields are filled
- Check browser console for errors
- Verify jsPDF and html2canvas are installed

### Route protection not working?

- Confirm `useLocation` is imported from react-router-dom
- Check session state is properly set
- Verify useEffect dependencies

---

## 📚 API Reference

### Supabase Auth Methods

```javascript
// Sign up
supabase.auth.signUp({ email, password })

// Sign in
supabase.auth.signInWithPassword({ email, password })

// Sign out
supabase.auth.signOut()

// Get session
supabase.auth.getSession()

// Listen to auth changes
supabase.auth.onAuthStateChange(callback)
```

---

## 🔮 Future Enhancements

### Planned Features
- [ ] Multiple resume templates
- [ ] Real-time preview as you type
- [ ] Save multiple resumes per user
- [ ] Export to different formats (DOCX, JSON)
- [ ] Resume analytics and insights
- [ ] AI-powered content suggestions
- [ ] Custom color themes
- [ ] Drag-and-drop section reordering
- [ ] Social media integration
- [ ] Resume sharing via unique links

### Technical Improvements
- [ ] Add unit tests (Jest + React Testing Library)
- [ ] Implement E2E tests (Playwright)
- [ ] Add loading skeletons
- [ ] Optimize bundle size
- [ ] Add PWA support
- [ ] Implement dark mode
- [ ] Add internationalization (i18n)

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a new branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Your Name**

- GitHub: [@your-username](https://github.com/Rafi1210)


---

## 🙏 Acknowledgments

- [Supabase](https://supabase.com) - For the amazing backend platform
- [TailwindCSS](https://tailwindcss.com) - For the utility-first CSS framework
- [Vite](https://vitejs.dev) - For the lightning-fast build tool
- [React Router](https://reactrouter.com) - For seamless routing
- [jsPDF](https://github.com/parallax/jsPDF) - For PDF generation

---


**Built with ❤️ using React, Vite, TailwindCSS, and Supabase**