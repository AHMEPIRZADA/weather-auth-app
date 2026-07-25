import React, { useState } from 'react';
export default function App() {
  const [cart, setCart] = useState(["Milk", "Bread"]);
  const handleCartOperations = () => {
    let updatedCart = ["Milk", "Bread"];
    updatedCart.push("Eggs");
    updatedCart.push("Butter");
    updatedCart.pop();
    setCart(updatedCart);
  };
  const [attendance, setAttendance] = useState(["Ali", "Sara", "Ahmed"]);
  const [firstStudent, setFirstStudent] = useState("Ali");
  const handleAttendanceOperations = () => {
    let updatedStudents = ["Ali", "Sara", "Ahmed"];
    updatedStudents.unshift("Zara");
    updatedStudents.shift();
    setAttendance(updatedStudents);
    setFirstStudent(updatedStudents[0]);
  };
  const originalFruits = ["Apple", "Banana", "Orange", "Mango", "Grapes"];
  const slicedFruits = originalFruits.slice(1, 4);
  const [subjects, setSubjects] = useState(["Math", "Science", "English", "History"]);
  const handleSubjectReplace = () => {
    let updatedSubjects = ["Math", "Science", "English", "History"];
    updatedSubjects.splice(2, 1, "Computer Science");
    setSubjects(updatedSubjects);
  };
  const [moviesData, setMoviesData] = useState({
    finalMovies: ["Avatar", "Titanic", "Inception"],
    topTwo: []
  });
  const handleMovieOperations = () => {
  let movies = ["Avatar", "Titanic", "Inception"];
  movies.push("Interstellar");
  movies.unshift("The Matrix");
  movies.shift();
  movies.pop();
  movies.splice(1, 1, "Joker"); 
  let topTwo = movies.slice(0, 2);
    setMoviesData({
      finalMovies: movies,
      topTwo: topTwo
    });
  };
  const [tableNum, setTableNum] = useState(2);
  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>⚡ JavaScript & React Practice Dashboard</h1>
        <p style={styles.subtitle}>Created by Ahmed | Interactive Array Methods & Logic Showcase</p>
      </header>
      <div style={styles.grid}>
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>1. Shopping Cart (push & pop)</h2>
          <p style={styles.desc}>Adds 'Eggs' & 'Butter', then removes the last item ('Butter').</p>
          <div style={styles.badgeContainer}>
            {cart.map((item, index) => (
              <span key={index} style={styles.badge}>{item}</span>
            ))}
          </div>
          <button style={styles.button} onClick={handleCartOperations}>Run Cart Methods</button>
        </div>
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>2. Class Attendance (shift & unshift)</h2>
          <p style={styles.desc}>Unshifts 'Zara', shifts first item.</p>
          <div style={styles.badgeContainer}>
            {attendance.map((item, index) => (
              <span key={index} style={{ ...styles.badge, backgroundColor: '#22c55e' }}>{item}</span>
            ))}
          </div>
          <p style={styles.infoText}>First Student Now: <strong>{firstStudent}</strong></p>
          <button style={styles.button} onClick={handleAttendanceOperations}>Update Attendance</button>
        </div>
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>3. Favorite Fruits (slice)</h2>
          <p style={styles.desc}>Slices index 1 to 3 ("Banana", "Orange", "Mango"). Original array remains unchanged.</p>
          <p><strong>Original:</strong> {originalFruits.join(", ")}</p>
          <p><strong>Sliced Array:</strong></p>
          <div style={styles.badgeContainer}>
            {slicedFruits.map((item, index) => (
              <span key={index} style={{ ...styles.badge, backgroundColor: '#eab308' }}>{item}</span>
            ))}
          </div>
        </div>
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>4. Replace Subjects (splice)</h2>
          <p style={styles.desc}>Replaces 'English' with 'Computer Science'.</p>
          <div style={styles.badgeContainer}>
            {subjects.map((item, index) => (
              <span key={index} style={{ ...styles.badge, backgroundColor: '#a855f7' }}>{item}</span>
            ))}
          </div>
          <button style={styles.button} onClick={handleSubjectReplace}>Replace 'English'</button>
        </div>
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>5. Movie Collection (Multiple Methods)</h2>
          <p style={styles.desc}>Performs push, unshift, shift, pop, splice, and slice in sequence.</p>
          <p><strong>Final Movies:</strong> {moviesData.finalMovies.join(", ")}</p>
          <p><strong>Top 2 Movies (Sliced):</strong> {moviesData.topTwo.join(", ")}</p>
          <button style={styles.button} onClick={handleMovieOperations}>Process Movie List</button>
        </div>
        <div style={{ ...styles.card, gridColumn: 'span 1' }}>
          <h2 style={styles.cardTitle}>6. Interactive Table Generator</h2>
          <p style={styles.desc}>Enter a number to generate its math table dynamically:</p>
          <input 
            type="number" 
            value={tableNum} 
            onChange={(e) => setTableNum(e.target.value)} 
            style={styles.input}
          />
          <div style={styles.tableBox}>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
              <p key={i} style={{ margin: '4px 0' }}>
                {tableNum} × {i} = <strong>{tableNum * i}</strong>
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
const styles = {
  container: {
    backgroundColor: '#0f172a',
    color: '#f8fafc',
    minHeight: '100vh',
    padding: '40px 20px',
    fontFamily: 'Inter, system-ui, sans-serif'
  },
  header: {
    textAlign: 'center',
    marginBottom: '40px'
  },
  title: {
    fontSize: '2.5rem',
    color: '#38bdf8',
    marginBottom: '10px'
  },
  subtitle: {
    color: '#94a3b8',
    fontSize: '1.1rem'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '24px',
    maxWidth: '1200px',
    margin: '0 auto'
  },
  card: {
    backgroundColor: '#1e293b',
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.3)',
    border: '1px solid #334155',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between'
  },
  cardTitle: {
    fontSize: '1.25rem',
    color: '#38bdf8',
    marginTop: 0
  },
  desc: {
    color: '#cbd5e1',
    fontSize: '0.9rem',
    marginBottom: '16px'
  },
  badgeContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    margin: '12px 0'
  },
  badge: {
    backgroundColor: '#3b82f6',
    color: '#ffffff',
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '0.85rem',
    fontWeight: 'bold'
  },
  button: {
    backgroundColor: '#38bdf8',
    color: '#0f172a',
    border: 'none',
    padding: '10px 16px',
    borderRadius: '8px',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginTop: '16px',
    transition: 'background 0.2s'
  },
  input: {
    padding: '8px 12px',
    borderRadius: '6px',
    border: '1px solid #475569',
    backgroundColor: '#0f172a',
    color: '#fff',
    width: '100%',
    marginBottom: '12px',
    fontSize: '1rem'
  },
  tableBox: {
    backgroundColor: '#0f172a',
    padding: '12px',
    borderRadius: '8px',
    fontSize: '0.95rem'
  },
  infoText: {
    fontSize: '0.9rem',
    color: '#94a3b8'
  }};
