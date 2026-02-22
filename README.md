# HamLearning - Academic Productivity Web Application

A comprehensive academic management system designed to help students organize tasks, schedules, and wellness while providing tools for teachers to manage learning materials and track student progress.

## 🚀 Tech Stack

- **Frontend:** React 18 + Vite
- **Backend:** Supabase (PostgreSQL + Authentication)
- **Deployment:** Vercel
- **Routing:** React Router v6
- **State Management:** React Context API

## 📋 Features

1. **User Dashboard** - Centralized view of tasks, schedules, and wellness
2. **Task Management** - Create, organize, and track academic tasks
3. **Calendar & Scheduling** - Plan daily, weekly, and monthly activities
4. **Wellness Tracker** - Break reminders and burnout prevention
5. **Accessibility** - Text-to-speech navigation for inclusivity
6. **Teacher Dashboard** - Upload materials and track student progress

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Auth/              # Login, Signup (✅ Complete)
│   ├── Dashboard/         # User Dashboard
│   ├── Tasks/             # Task Management
│   ├── Calendar/          # Calendar & Scheduling
│   ├── Wellness/          # Wellness Tracker
│   ├── Accessibility/     # Text-to-Speech
│   └── Teacher/           # Teacher Dashboard
├── contexts/              # React Context providers
├── hooks/                 # Custom React hooks
├── lib/                   # External library configs
├── config/                # Feature flags
└── utils/                 # Shared utilities
```

## 🚦 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Git

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/JhonMichaelSabado/HamLearning.git
cd HamLearning
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
Create a `.env` file in the root directory:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. **Run development server**
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 👥 Team Collaboration

### For Team Members

**See [TEAM_GUIDE.md](TEAM_GUIDE.md) for quick start instructions.**

### Working on Your Module

1. Create your feature branch:
```bash
git checkout develop
git checkout -b feature/your-module-name
```

2. Enable your module in `src/config/features.js`

3. Build your components in `src/components/YourModule/`

4. Commit and push:
```bash
git add .
git commit -m "feat(module): description"
git push origin feature/your-module-name
```

5. Create a Pull Request to `develop` branch

### Documentation

- **[PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)** - Module breakdown and dependencies
- **[DEVELOPMENT_GUIDE.md](DEVELOPMENT_GUIDE.md)** - Detailed development guidelines
- **[DATABASE_SCHEMA.md](DATABASE_SCHEMA.md)** - Database tables and SQL scripts
- **[AI_PROMPT_TEMPLATE.md](AI_PROMPT_TEMPLATE.md)** - Template for AI-assisted development
- **[TEAM_GUIDE.md](TEAM_GUIDE.md)** - Quick collaboration guide

## 🗄️ Database Setup

1. Go to [Supabase SQL Editor](https://supabase.com/dashboard/project/svteqzvrpewedkhsmpdk/sql)
2. Run the SQL scripts from [DATABASE_SCHEMA.md](DATABASE_SCHEMA.md)
3. Verify tables in Table Editor

## 📦 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

## 🚀 Deployment

The project is automatically deployed to Vercel:
- **Production:** https://ham-learning.vercel.app
- **Dashboard:** https://vercel.com/jhonmichaelsabados-projects/ham-learning

Push to `main` branch triggers automatic deployment.

## 🔐 Authentication

Authentication is handled by Supabase Auth:
- Email/Password signup and login
- Session management
- Protected routes
- User context available via `useAuth()` hook

## 🤝 Contributing

1. Choose a module from [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)
2. Read [DEVELOPMENT_GUIDE.md](DEVELOPMENT_GUIDE.md)
3. Create feature branch
4. Build your module
5. Test thoroughly
6. Submit Pull Request

## 📄 License

This project is for educational purposes.

## 👨‍💻 Team

- **Project Lead:** Jhon Michael Sabado
- **Module Assignments:** See [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)

## 🆘 Support

For questions and issues:
1. Check documentation files
2. Review existing code in `src/components/Auth/`
3. Ask in team group chat
4. Create an issue on GitHub

---

**Built with ❤️ for students by students**
