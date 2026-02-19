Active Build Checklist for Pomodoro App

[x] Set up project structure
  - [x] Confirm `src/components/` directory exists for reusable UI pieces.
  - [x] Remove or avoid custom `.css` files for components (use Tailwind utilities instead, except for any truly global animations).
  - [x] Ensure React 18 + TypeScript + Vite are correctly configured and app runs (note: `npm install` currently reports an ESLint tooling peer-dependency conflict that does not affect the React/Vite/TypeScript runtime configuration and can be addressed separately in a later checklist step).

[x] Configure global styling and layout
  - [x] Enable dark-mode friendly base styles using Tailwind (background, text colors).
  - [x] Set up a full-screen, centered layout for the timer (flexbox/grid in the main app shell).
  - [x] Define typography scale and spacing utilities to keep the interface minimalist and consistent.

[x] Design the main Pomodoro layout
  - [x] Create a main timer section centered on the page.
  - [x] Reserve space for mode label (e.g., "Work" / "Break") above or near the timer.
  - [x] Reserve space for controls (Start, Pause, Reset) below the timer.
  - [x] Plan responsive behavior for mobile vs. desktop (timer size, button layout).

[x] Define timer state and modes
  - [x] Decide state shape for timer duration, remaining time, running/paused status, and current mode.
  - [x] Define constants for default durations (25:00 work, 5:00 break) in a single source of truth.
  - [x] Decide how to track and toggle between "Work" and "Break" modes.

[x] Implement countdown timing logic
  - [x] Choose timing mechanism (e.g., `setInterval` or similar) and where it lives in the component tree.
  - [x] Implement logic to decrement remaining time once per second when in running state.
  - [x] Ensure timer stops cleanly at 00:00 (no negative values).
  - [x] Decide behavior when a period ends (auto-switch to the other mode vs. stop and wait).

[x] Implement core controls behavior
  - [x] Define Start button behavior (start timer from current remaining time, disable if already running).
  - [x] Define Pause button behavior (pause countdown without resetting remaining time).
  - [x] Define Reset button behavior (reset remaining time according to current mode’s default duration and stop timer).
  - [x] Ensure controls correctly update both timer state and timing mechanism.

[x] Handle mode switching behavior
  - [x] Decide user-facing control for switching modes (automatic at end of period and/or manual toggle).
  - [x] When switching modes, initialize remaining time with the correct mode duration.
  - [x] Ensure switching modes does not leave stale intervals running.

[x] Implement visual timer display
  - [x] Decide on time format (MM:SS) and implement formatting helper.
  - [x] Ensure leading zeros are displayed (e.g., 05:09, 00:07).
  - [x] Make timer visually prominent with appropriate font size and weight using Tailwind classes.

[x] Implement Work/Break visual states
  - [x] Choose base dark background color for the app.
  - [x] For Work mode, apply red accents (text, border, or subtle background overlay).
  - [x] For Break mode, apply green accents.
  - [x] Ensure mode-specific colors are clearly distinguishable and accessible.

[x] Implement controls UI
  - [x] Design Start, Pause, and Reset buttons with Tailwind utility classes (sizes, colors, hover/focus states).
  - [x] Arrange buttons using a simple layout (horizontal row or vertical stack) that remains clean on small screens.
  - [x] Ensure focus styles and hit areas support keyboard and touch interactions.

[x] Add basic UX polish
  - [x] Decide behavior when user navigates away or reloads (timer resets vs. persists; if persisting, plan storage).
  - [x] Provide subtle feedback for state changes (e.g., button state changes, color transitions when mode switches).
  - [x] Consider simple transitions for color/background when changing modes to avoid harsh changes.

[x] Testing and verification
  - [x] Manually verify that starting, pausing, and resetting work as intended in both modes.
  - [x] Verify timer accuracy over several minutes (no noticeable drift).
  - [x] Verify mode colors (red for Work, green for Break) in both light and dark environments.
  - [x] Test on different viewport sizes (mobile, tablet, desktop) for layout integrity.

[x] Future enhancements (optional)
  - [x] Plan for configurable durations (custom work/break lengths).
  - [x] Plan for tracking completed Pomodoro cycles.
  - [x] Plan for simple sound or notification when a session completes (respecting user preferences).

🎉 V1 Build Complete!
