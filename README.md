# React Jobs Portal

A modern, responsive job listing and management platform built with React, Vite, and Tailwind CSS. This application allows users to browse job listings, view detailed job information, and for employers to post, edit, and manage job listings.

## 🚀 Features

- **Job Browsing**: Browse all available job listings with detailed information
- **Job Search & Filter**: View featured jobs on the home page
- **Job Details**: View complete job information including company details and salary
- **Post Jobs**: Employers can post new job listings
- **Edit Jobs**: Update existing job postings
- **Delete Jobs**: Remove job listings
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Real-time Updates**: JSON Server for instant data persistence
- **Toast Notifications**: User feedback for actions (add, edit, delete)
- **Loading States**: Spinner component for better UX during data fetching

## 🛠️ Tech Stack

- **Frontend Framework**: React 19.2.4
- **Build Tool**: Vite 8.0.0
- **Routing**: React Router DOM 7.13.1
- **Styling**: Tailwind CSS 4.2.1
- **Icons**: React Icons 5.6.0
- **Loading Spinner**: React Spinners 0.17.0
- **Notifications**: React Toastify 11.0.5
- **Backend**: JSON Server (Mock API)
- **Code Quality**: ESLint 9.39.4

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager
- Git

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/ssachin15/REACTJOBS.git
   cd REACTJOBS
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install additional dependencies** (if not already installed)
   ```bash
   npm install react-icons react-spinners react-toastify
   ```

## 🚀 Getting Started

### Start the Development Server

```bash
npm run dev
```

The frontend will be available at: `http://localhost:3000` (or next available port if 3000 is in use)

### Start the JSON Server (API)

In a new terminal:

```bash
npm run server
```

The backend API will be available at: `http://localhost:8000`

**Note**: Both servers need to be running for full functionality.

## 📁 Project Structure

```
vite-project/
├── src/
│   ├── components/
│   │   ├── Card.jsx                 # Reusable card container
│   │   ├── Hero.jsx                 # Hero section component
│   │   ├── HomeCards.jsx            # Featured cards on home page
│   │   ├── jobListing.jsx           # Individual job listing card
│   │   ├── jobListings.jsx          # Job listings container
│   │   ├── Navbar.jsx               # Navigation bar
│   │   ├── Spinner.jsx              # Loading spinner
│   │   └── ViewAllJobs.jsx          # Call-to-action button
│   ├── layouts/
│   │   └── MainLayout.jsx           # Main layout wrapper
│   ├── pages/
│   │   ├── HomePage.jsx             # Home page
│   │   ├── JobsPage.jsx             # All jobs page
│   │   ├── JobPage.jsx              # Individual job details
│   │   ├── AddJobPage.jsx           # Add new job form
│   │   ├── EditJobPage.jsx          # Edit job form
│   │   └── NotFoundPage.jsx         # 404 error page
│   ├── assets/
│   │   └── images/
│   │       └── logo.png             # Application logo
│   ├── App.jsx                      # Main app component with routing
│   ├── main.jsx                     # React DOM entry point
│   ├── index.css                    # Global styles
│   └── jobs.json                    # Mock job data
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── index.html                       # HTML entry point
├── vite.config.js                   # Vite configuration
├── tailwind.config.js               # Tailwind CSS configuration
├── eslint.config.js                 # ESLint configuration
├── postcss.config.js                # PostCSS configuration
└── package.json                     # Dependencies and scripts
```

## 🔄 Available Routes

| Route | Description |
|-------|-------------|
| `/` | Home page with featured jobs |
| `/jobs` | Browse all job listings |
| `/jobs/:id` | View individual job details |
| `/add-job` | Add a new job listing |
| `/edit-job/:id` | Edit an existing job |
| `*` | 404 Not Found page |

## 🔌 API Endpoints

The application uses JSON Server as the backend. It proxies all `/api/*` requests to `http://localhost:8000`.

### Jobs API

- **GET** `/api/jobs` - Get all jobs
- **GET** `/api/jobs/:id` - Get a specific job
- **POST** `/api/jobs` - Create a new job
- **PUT** `/api/jobs/:id` - Update a job
- **DELETE** `/api/jobs/:id` - Delete a job

## 💻 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run server` - Start JSON Server on port 8000

## 📝 Job Object Structure

```javascript
{
  id: 1,
  title: "React Developer",
  type: "Full-Time",
  description: "We are looking for a skilled React developer...",
  salary: "$70K - $90K",
  location: "Boston, MA",
  company: {
    name: "Tech Company Inc",
    description: "A leading tech company...",
    contactEmail: "jobs@techcompany.com",
    contactPhone: "123-456-7890"
  }
}
```

## 🎨 Customization

### Change Port Number

Edit `vite.config.js`:
```javascript
server: {
  port: 3000,  // Change this to your desired port
  // ...
}
```

### Styling

- Tailwind CSS classes are used throughout the project
- Global styles in `src/index.css`
- Configure Tailwind in `tailwind.config.js`

## 🐛 Troubleshooting

**Port Already in Use**
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9  # macOS/Linux
netstat -ano | findstr :3000   # Windows
```

**Dependencies Not Installed**
```bash
npm install
npm install react-icons react-spinners react-toastify
```

**JSON Server Not Running**
Make sure to run `npm run server` in a separate terminal while developing.

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

**ssachin15**
- GitHub: [@ssachin15](https://github.com/ssachin15)

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Support

For questions or issues, please create an issue on GitHub: [Issues](https://github.com/ssachin15/REACTJOBS/issues)

---

**Happy Coding! 🎉**
