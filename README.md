# First D3.js Barplot - React Component

A React component that renders a horizontal bar chart using D3.js scale functions for data visualization. This project demonstrates integrating D3.js math utilities with React's declarative rendering for clean, interactive charts.

## Features

- **Horizontal Bar Chart**: Displays data as horizontal bars with country names on the y-axis and student counts on the x-axis.
- **D3 Scales**: Uses `d3.scaleBand` for categorical y-axis and `d3.scaleLinear` for quantitative x-axis.
- **React Rendering**: All SVG elements are rendered via JSX, no D3 DOM manipulation.
- **Interactive Hover Effects**: Hover over bars or background rows to highlight with color changes and subtle shadows.
- **Minimalist Design**: Clean, eye-friendly color palette with maguey-inspired greens and Yanone Kaffeesatz font.
- **Responsive Layout**: Chart is centered and constrained to a maximum width of 500px.

## Technologies Used

- **React**: For component structure and state management.
- **D3.js**: For scale functions (no DOM manipulation).
- **Vite**: For fast development and build tooling.
- **SVG**: For scalable vector graphics rendering.

## Data Structure

The component accepts a `data` prop as an array of objects:

```javascript
const data = [
  { country: "United States", students: 68 },
  { country: "France", students: 21 },
  // ... more entries
];
```

## Installation and Usage

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd first-d3-barplot
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open your browser to `http://localhost:5173` to view the chart.

## Project Structure

- `src/App.jsx`: Main app component with sample data and layout.
- `src/Barplot.jsx`: Reusable bar chart component.
- `src/index.css`: Global styles and color variables.
- `src/main.jsx`: App entry point.

## Customization

- **Colors**: Modify the green palette in `src/index.css` and `src/Barplot.jsx`.
- **Dimensions**: Adjust `width` and `height` in `src/Barplot.jsx`.
- **Data**: Pass different data arrays to the `Barplot` component.
- **Fonts**: Change font in `src/index.css` (currently Yanone Kaffeesatz from Google Fonts).

## License

This project is part of the 2026 D3 + React Course, Module 1.
