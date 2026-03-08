# My Heart's Delight

## Overview

**My Heart's Delight** is a modern, interactive, and visually engaging web application built with React, TypeScript, and Tailwind CSS. It is designed to deliver a delightful, personalized experience, featuring animated scenes, music, and custom UI components. The project leverages shadcn-ui and Radix UI primitives for accessible and beautiful UI elements.

## Purpose

The purpose of this project is to create a heartfelt, interactive web experience—perfect for special occasions, personal dedications, or creative digital gifts. It combines multimedia, animation, and thoughtful design to make every visit memorable.

## Features

- 🎵 Background music and sound effects
- 💖 Animated floating hearts, confetti, and cursor trails
- 📸 Photo gallery and themed scenes
- 🎁 Interactive gifts and surprises
- 🧩 Modular, reusable UI components (buttons, dialogs, tooltips, etc.)
- 🌙 Dark mode support
- ⚡ Fast development with Vite and hot reloading
- 🧪 Built-in testing with Vitest and Testing Library

## Folder Structure

```
my-heart-s-delight-main/
│
├── public/                # Static assets (favicon, images, music, robots.txt)
│   ├── heart.jpg          # Favicon image
│   └── music/             # Background music files
│
├── src/
│   ├── assets/            # Image assets (PNG, JPEG)
│   ├── components/        # React components
│   │   ├── ui/            # UI primitives (buttons, dialogs, etc.)
│   ├── hooks/             # Custom React hooks
│   ├── lib/               # Utility functions
│   ├── pages/             # Page components (Index, NotFound)
│   ├── test/              # Test setup and example tests
│   ├── App.tsx            # Main app component
│   ├── main.tsx           # App entry point
│   └── ...                # Styles and type definitions
│
├── index.html             # Main HTML file
├── package.json           # Project metadata and scripts
├── tailwind.config.ts     # Tailwind CSS configuration
├── vite.config.ts         # Vite configuration
├── tsconfig.json          # TypeScript configuration
└── README.md              # Project documentation
```

## Setup

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- [npm](https://www.npmjs.com/) (comes with Node.js)

### Installation

1. **Clone the repository:**
   ```sh
   git clone https://github.com/Deadshot690/My-Heart-s-Delight.git
   cd my-heart-s-delight-main
   ```

2. **Install dependencies:**
   ```sh
   npm install
   ```

3. **Start the development server:**
   ```sh
   npm run dev
   ```
   The app will be available at `http://localhost:8080` (or the port specified in `vite.config.ts`).

4. **Run tests:**
   ```sh
   npm run test
   ```

## Contribution

Contributions are welcome! To contribute:

1. Fork the repository.
2. Create a new branch for your feature or bugfix.
3. Make your changes and add tests if applicable.
4. Commit and push your changes.
5. Open a pull request describing your changes.

Please follow the existing code style and conventions. For major changes, open an issue first to discuss your ideas.

## License

No license file was found in the repository. Please add a LICENSE file to specify the terms of use. If you intend this project to be open source, consider using an OSI-approved license such as MIT, Apache 2.0, or GPL.

---