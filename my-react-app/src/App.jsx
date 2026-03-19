import { useState, useEffect } from 'react';
import './App.css';

export default function App() {
  const [students, setStudents] = useState([]);
  const [filter, setFilter] = useState('All');
  const [showLow, setShowLow] = useState(false);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => {
        setStudents(data.map(u => ({
          ...u,
          attendance: Math.floor(Math.random() * 100),
          isPresent: Math.random() > 0.5
        })));
      });
  }, []);

  const displayed = students.filter(s => {
    if (filter === 'Present' && !s.isPresent) return false;
    if (filter === 'Absent' && s.isPresent) return false;
    if (showLow && s.attendance >= 75) return false;
    return true;
  });

  return (
    <div className="container">
      <h2>Student Attendance</h2>
      
      <div className="controls">
        <div className="button-group">
          <button 
            className={filter === 'All' ? 'active' : ''} 
            onClick={() => setFilter('All')}
          >All</button>
          <button 
            className={filter === 'Present' ? 'active' : ''} 
            onClick={() => setFilter('Present')}
          >Present</button>
          <button 
            className={filter === 'Absent' ? 'active' : ''} 
            onClick={() => setFilter('Absent')}
          >Absent</button>
        </div>
        
        <label className="checkbox-label">
          <input type="checkbox" onChange={e => setShowLow(e.target.checked)} />
          Show low attendance (&lt;75%)
        </label>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Status</th>
              <th>Attendance</th>
            </tr>
          </thead>
          <tbody>
            {displayed.map(s => (
              <tr 
                key={s.id} 
                onClick={() => setSelected(s.id)}
                className={selected === s.id ? 'selected-row' : ''}
              >
                <td className="student-name">{s.name}</td>
                <td>
                  <span className={`status-pill ${s.isPresent ? 'present' : 'absent'}`}>
                    {s.isPresent ? 'Present' : 'Absent'}
                  </span>
                </td>
                <td className="attendance-cell" style={{ 
                  color: s.attendance >= 75 ? '#48bb78' : '#f56565' 
                }}>
                  {s.attendance}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}