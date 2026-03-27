import Barplot from "./Barplot";

const data = [
  { country: "United States", students: 68 },
  { country: "France", students: 21 },
  { country: "United Kingdom", students: 21 },
  { country: "Germany", students: 20 },
  { country: "Switzerland", students: 13 },
  { country: "Spain", students: 10 },
  { country: "Netherlands", students: 9 },
  { country: "India", students: 9 },
  { country: "Singapore", students: 8 },
  { country: "Ireland", students: 8 },
  { country: "Sweden", students: 7 },
  { country: "Australia", students: 7 },
  { country: "Canada", students: 6 },
  { country: "Finland", students: 5 },
  { country: "Mexico", students: 4 },
  { country: "Brazil", students: 4 },
  { country: "Saudi Arabia", students: 3 },
  { country: "Romania", students: 3 },
  { country: "Philippines", students: 3 },
  { country: "New Zealand", students: 3 },
];

export default function App() {
  return (
    <>
      <div
        className="App"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-start",
          minHeight: "100vh",
          width: "100%",
          maxWidth: "500px",
          margin: "0 auto",
          paddingTop: "1.5rem",
          backgroundColor: "#f4fbf8",
        }}
      >
        <h2 style={{ marginTop: "1.5rem" }}>First D3.js Barplot</h2>
        <h4>Number of students by country</h4>
        <Barplot data={data} />
      </div>
      <p>React + D3 scale Course: Module 1 project</p>
    </>
  );
}
