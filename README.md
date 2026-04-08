# Interactive Wall Calendar Component

A responsive, interactive React calendar component that mimics the look and feel of a physical spiral-bound wall calendar. Developed as part of a frontend engineering assignment.

## Features Included

- **Day-Range Selector**: Users can intuitively select a start and end date on the calendar grid. The UI clearly highlights the start, end, and all days in between.
- **Notes Section**: An integrated "sticky-note" style area for jotting down memos, leveraging `localStorage` for basic data persistence so notes are saved between refreshes.
- **Responsive Design**: Designed to be gorgeous on desktops and seamlessly stack into a touch-friendly layout on mobile screens.
- **Physical Wall Calendar Aesthetics**: Built with a custom "spiral-binding" visual effect at the top, along with a vivid hero image and date banner that evoke a highly-polished physical product.
- **Modern Tech Stack**: Scaffolded with Vite and React, using `date-fns` for lightweight, localized calendar math, and `lucide-react` for crisp SVG icons.

## Architecture and Choices

- **Component Modularity**: The layout is split into logical pieces:
  - `CalendarCard`: The framing wrapper containing the spiral binding.
  - `HeroImage`: The top illustrative section containing the current month/year overlay.
  - `CalendarGrid`: The core date selection feature.
  - `NotesSection`: The dedicated persistent note area.
- **Styling**: Vanilla CSS was deliberately chosen to exhibit strong foundational knowledge of modern CSS layout techniques (CSS Grid & Flexbox) without reliance on heavy frameworks. Beautiful visual elements include gradients for lined paper in the notes area and custom rotate/transform operations for the angled hero overlays.
- **State Management**: React's `useState` manages the selections cleanly, while `useEffect` syncs notes efficiently to `localStorage`.

## How to Run Locally

1. Ensure you have Node.js installed.
2. Clone this repository and navigate to its directory.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run the development server:
   ```bash
   npm run dev
   ```
5. Open `http://localhost:5173` in your browser.

## Deployment

Deployment can be done effortlessly using platforms like [Vercel](https://vercel.com/) or [Netlify](https://netlify.com/):
1. Push your code to a GitHub repository.
2. Login to Vercel/Netlify.
3. Import your repository. The platform will automatically detect Vite and set the build command to `npm run build` and publish directory to `dist`.
4. Click Deploy.
