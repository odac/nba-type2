# NexusRM Corporate Command Center

## Overview

NexusRM Corporate Command Center is a high-density, single-page interactive web dashboard designed for Corporate Relationship Managers (RMs). It provides a comprehensive interface for RMs to manage their client portfolio, analyze client-specific trends, and generate AI-driven sales scripts. The application is built using modern, framework-less web technologies to ensure high performance and maintainability.

## Current Features

### Layout & Design
- **Three-Pane Dashboard:** A responsive three-pane layout that adapts to different screen sizes.
  - **Left Sidebar (Lead Navigator):** A searchable, scrollable list of "Hot Leads."
  - **Center Panel (Client 360):** A detailed profile of the selected client.
  - **Right Panel (AI Action Center):** An AI-powered recommendation engine.
- **"FinTech Midnight" Theme:** A professional, terminal-style dark theme with a deep slate background, emerald green accents for positive indicators, and amber for warnings.
- **Typography:** Uses "Inter" for UI labels and "Roboto Mono" for data values, creating a clear visual hierarchy.
- **Iconography:** Utilizes icons to enhance usability and visual appeal.

### Components & Interactivity
- **Lead Navigator:**
  - Displays leads with their company name, "Propensity to Buy" score, and a sparkline of their recent transaction volume.
  - A global search bar allows for real-time filtering of leads.
- **Client 360 Panel:**
  - Shows key metrics for the selected client, including a 3-year revenue trend chart, employee count, and sector.
  - Includes a transaction heatmap and a market intelligence feed.
- **AI Action Center:**
  - A "Generate Next Best Action" button that simulates an AI recommendation.
  - Displays a strategic recommendation, the reasoning behind it ("Why Now?"), and a ready-to-use pitch.
- **State Management:** Clicking a lead in the navigator instantly updates the data in the center and right panels.

### Technology Stack
- **HTML, CSS, JavaScript (ES Modules)**
- **Web Components:** For creating encapsulated, reusable UI elements.
- **Chart.js:** For data visualization (e.g., revenue growth chart).
- **No Frameworks:** Built without relying on external frameworks like React, ensuring a lightweight and fast user experience.

## Implementation Plan (Current Task)

1.  **Setup Project Structure:**
    *   Create an `index.html` with the basic three-pane layout.
    *   Create a `style.css` and define the "FinTech Midnight" theme using CSS variables.
    *   Create a `main.js` to handle application logic and component registration.
    *   Create a `data.js` to store and export the sample client data.
    *   Create a `components` directory to house the Web Components.

2.  **Create Web Components:**
    *   `LeadNavigator.js`: A custom element to display the list of leads.
    *   `Client360.js`: A custom element for the detailed client profile.
    *   `AIActionCenter.js`: A custom element for the AI recommendations.
    *   `Header.js`: A custom element for the main application header.

3.  **Implement Styling:**
    *   Apply the "FinTech Midnight" theme to all components.
    *   Use CSS Grid and Flexbox for a responsive layout.
    *   Style the charts, sparklines, and other UI elements for a professional look.

4.  **Add Interactivity:**
    *   Implement the real-time search functionality in the Lead Navigator.
    *   Create a custom event system for communication between components (e.g., when a lead is selected).
    *   Implement the "Generate Next Best Action" button logic.
    *   Add a "Copy to Clipboard" feature for the sales pitch.

5.  **Integrate Chart.js:**
    *   Add Chart.js from a CDN.
    *   Create a reusable chart component or function to display the revenue trend data.
