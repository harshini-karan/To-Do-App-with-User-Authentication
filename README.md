# To-Do App with User Authentication (React Native CLI + TypeScript)

A mobile To-Do application built with **React Native CLI** and **TypeScript**.

## Features

- Register and login with email + password (local storage based auth flow).
- Add tasks with:
  - Title
  - Description
  - Created date-time (auto)
  - Deadline
  - Priority (high / medium / low)
  - Category/tag
- Mark tasks as complete and undo complete state.
- Delete tasks.
- Task list sorted with a mixed ranking algorithm:
  - Completion status first
  - Priority score
  - Deadline urgency
  - Creation time as a tie-breaker
- User-specific task storage with persistence via AsyncStorage.

## Tech Stack

- React Native CLI
- TypeScript
- React Context API for state management
- AsyncStorage for persistence

## Project Structure

```
.
├── App.tsx
├── index.js
├── src
│   ├── components
│   │   ├── AuthForm.tsx
│   │   ├── TaskForm.tsx
│   │   └── TaskItem.tsx
│   ├── context
│   │   ├── AuthContext.tsx
│   │   └── TaskContext.tsx
│   ├── screens
│   │   ├── AuthScreen.tsx
│   │   └── TodoScreen.tsx
│   ├── types
│   │   └── models.ts
│   └── utils
│       └── storage.ts
└── ... RN config files
```

## Run Locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start Metro:

   ```bash
   npm run start
   ```

3. Run on Android:

   ```bash
   npm run android
   ```

4. Run on iOS:

   ```bash
   npm run ios
   ```

## Notes

- This assignment implementation uses a **basic local authentication system** for simplicity.
- For production, replace with Firebase Auth or a secure backend API.

## Offline Validation (No npm install required)

If your environment blocks npm registry access, you can still run an automated validation script:

```bash
python3 scripts/validate_assignment.py
```

Or via package script (after dependencies are available):

```bash
npm run validate:offline
```

This checks that authentication, task CRUD, required task fields, persistence wiring, and ranking logic are present in the codebase.
