import React, { useState } from "react";
import * as d3 from "d3";
// Initialize the react component and set up the SVG canvas dimensions and margins.
// Create scales for the x and y axes based on the data.
//  Render the bars for each country, along with the corresponding labels and a baseline
// for the x-axis.
export default function Barplot({ data }) {
  // square chart area
  const width = 500;
  const height = 400;
  const margin = { top: 20, right: 20, bottom: 0, left: 120 };
  const innerWidth = width - margin.left - margin.right;
  const innerHeight = width - margin.left - margin.right; // use square inner area

  const countries = data.map((d) => d.country);
  const maxStudents = d3.max(data, (d) => d.students) ?? 0;

  const xScale = d3
    .scaleLinear()
    .domain([0, maxStudents])
    .range([0, innerWidth]);

  const yScale = d3
    .scaleBand()
    .domain(countries)
    .range([0, innerHeight])
    .padding(0.1);

  const [hovered, setHovered] = useState(null);

  return (
    <svg
      width={width}
      height={height}
      style={{ backgroundColor: "#f4fbf8", border: "none", outline: "none" }}
    >
      <defs>
        <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow
            dx="2"
            dy="2"
            stdDeviation="2"
            flood-color="rgba(0,0,0,0.3)"
          />
        </filter>
      </defs>
      <g transform={`translate(${margin.left}, ${margin.top})`}>
        {data.map((d) => {
          const y = yScale(d.country);
          if (y === undefined) return null;
          const barWidth = xScale(d.students);
          const barHeight = yScale.bandwidth();
          return (
            <g key={d.country}>
              <rect
                x={0}
                y={y}
                width={innerWidth}
                height={barHeight}
                fill={
                  hovered === d.country
                    ? "rgba(95,158,160,0.2)"
                    : "rgba(95,158,160,0.1)"
                }
                onMouseEnter={() => setHovered(d.country)}
                onMouseLeave={() => setHovered(null)}
                style={{ cursor: "pointer" }}
              />
              <rect
                x={0}
                y={y}
                width={barWidth}
                height={barHeight}
                fill={hovered === d.country ? "#4A7B7D" : "#5F9EA0"}
                filter={hovered === d.country ? "url(#shadow)" : undefined}
                onMouseEnter={() => setHovered(d.country)}
                onMouseLeave={() => setHovered(null)}
                style={{ cursor: "pointer" }}
              />
              <text
                x={barWidth + 4}
                y={y + barHeight / 2}
                dominantBaseline="middle"
                textAnchor="start"
                fontSize={14}
                fill={hovered === d.country ? "#4A7B7D" : "#5F9EA0"}
              >
                {d.students}
              </text>
            </g>
          );
        })}

        {data.map((d) => {
          const y = yScale(d.country);
          if (y === undefined) return null;
          return (
            <text
              key={`label-${d.country}`}
              x={-8}
              y={y + yScale.bandwidth() / 2}
              textAnchor="end"
              dominantBaseline="middle"
              fontSize={14}
              fill={hovered === d.country ? "#4A7B7D" : "#5F9EA0"}
            >
              {d.country}
            </text>
          );
        })}

        <line
          x1={0}
          y1={innerHeight}
          x2={innerWidth}
          y2={innerHeight}
          stroke="#333"
        />
      </g>
    </svg>
  );
}
