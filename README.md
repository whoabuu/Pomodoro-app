# Pomodoro Timer

A minimalist, dark-mode Pomodoro timer built with React 18, TypeScript, and Tailwind CSS. This project demonstrates the **BMAD (Breakthrough Method for Agile AI-Driven Development)** workflow, utilizing Context Engineering principles to guide AI-assisted development.

## 🎯 Overview

This Pomodoro timer helps you maintain focus and productivity by alternating between work sessions (25 minutes) and break sessions (5 minutes). The interface features smooth color transitions, responsive design, and an intuitive user experience.

## 🏗️ Development Methodology

### BMAD Workflow

This project was built using the **BMAD (Breakthrough Method for Agile AI-Driven Development)** workflow, a structured approach to AI-assisted software development that emphasizes:

- **Context Engineering**: Maintaining persistent context through structured documentation
- **Incremental Development**: Building features step-by-step with clear checkpoints
- **AI Collaboration**: Leveraging AI assistance while maintaining human oversight and architectural control

### Memory Bank & Context Engineering

The `memory-bank/` folder contains structured context files that guide the development process:

#### `01-tech.md`
Defines the technical stack, architectural rules, and coding standards:
- React 18 with TypeScript via Vite
- Tailwind CSS utility-first styling
- Functional components with React Hooks
- Component-based file structure

#### `02-product.md`
Contains product specifications and requirements:
- Core timer logic (25:00 work, 5:00 break)
- UI/UX requirements (minimalist, dark-mode, color-coded modes)
- Future enhancement roadmap

#### `03-active.md`
Tracks the active development checklist:
- Step-by-step build tasks
- Progress tracking with checkboxes
- Completion status for each feature

These files serve as persistent context for AI assistants, ensuring consistent understanding of project requirements, technical constraints, and development progress throughout the build process.

## ✨ Features

- **Work/Break Modes**: Toggle between 25-minute work sessions and 5-minute breaks
- **Dynamic Color Transitions**: Smooth visual feedback with rose (Work) and emerald (Break) color schemes
- **Tab Title Syncing**: Browser tab title updates in real-time to show current timer status
- **Responsive Design**: Optimized for mobile, tablet, and desktop viewports
- **Accessibility**: Full keyboard navigation and screen reader support with ARIA labels
- **Timer Controls**: Start, Pause, and Reset functionality with visual state feedback
- **Automatic Mode Switching**: Seamlessly transitions between Work and Break modes when timer completes

## 🛠️ Tech Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4
- **Architecture**: Functional components with React Hooks

## 📁 Project Structure

```
pomodoro-app/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── TimerDisplay.tsx
│   │   ├── ModeToggle.tsx
│   │   └── Controls.tsx
│   ├── App.tsx              # Main application component
│   ├── index.css            # Global styles (Tailwind imports)
│   └── main.tsx             # Application entry point
├── memory-bank/             # Context Engineering files
│   ├── 01-tech.md           # Technical specifications
│   ├── 02-product.md        # Product requirements
│   └── 03-active.md         # Development checklist
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd pomodoro-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to the URL shown in the terminal (typically `http://localhost:5173`)

### Build for Production

```bash
npm run build
```

The production build will be output to the `dist/` directory.

## 🎨 Design Philosophy

- **Minimalist Interface**: Clean, distraction-free design focused on the timer
- **Dark Mode First**: Optimized for low-light environments and reduced eye strain
- **Smooth Transitions**: 500ms color transitions provide subtle visual feedback
- **Tactile Interactions**: Buttons feature scale animations and clear hover states

## 🔮 Future Enhancements

Planned features for V2:
- Configurable timer durations (custom work/break lengths)
- Completed Pomodoro cycle tracking
- Sound notifications when sessions complete (with user preference controls)

## 📝 License

This project is open source and available under the MIT License.

---

Built with ❤️ using the BMAD workflow and Context Engineering principles.
