// src/App.js
import React, { useState, useEffect } from 'react';
import tasksData from './tasks.json';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTopic, setNewTopic] = useState('');
  const [newDate, setNewDate] = useState('');

  useEffect(() => {
    setTasks(tasksData);
  }, []);

  const completedCount = tasks.filter(t => t.status === 'Completed').length;
  const progress = Math.round((completedCount / tasks.length) * 100);

  const updateStatus = (dayNumber, status) => {
    setTasks(tasks.map(task => task.dayNumber === dayNumber ? { ...task, status } : task));
  };

  const addTask = () => {
    if (!newTopic || !newDate) return;
    const newTask = {
      dayNumber: tasks.length + 1,
      date: newDate,
      topic: newTopic,
      status: 'Not Started'
    };
    setTasks([...tasks, newTask]);
    setNewTopic('');
    setNewDate('');
  };

  // Function to return row background color based on status
  const getRowColor = (status) => {
    switch(status) {
      case 'Completed':
        return '#d4edda'; // light green
      case 'In Progress':
        return '#fff3cd'; // light yellow
      default:
        return '#f8d7da'; // light red
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial', backgroundColor: '#d0e1f9', minHeight: '100vh' }}>
      <h1 style={{ color: '#333' }}>100-Day Planner Tracker</h1>
      <h3 style={{ color: '#555' }}>Progress: {progress}%</h3>

      <div style={{ background: '#ccc', width: '100%', height: '20px', marginBottom: '20px' }}>
        <div style={{ width: `${progress}%`, background: '#4caf50', height: '100%' }}></div>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <input 
          type="date" 
          value={newDate} 
          onChange={e => setNewDate(e.target.value)} 
          style={{ marginRight: '10px', padding: '5px' }} 
        />
        <input 
          type="text" 
          placeholder="New Task Topic" 
          value={newTopic} 
          onChange={e => setNewTopic(e.target.value)} 
          style={{ marginRight: '10px', padding: '5px', width: '250px' }} 
        />
        <button onClick={addTask} style={{ padding: '5px 10px' }}>Add Task</button>
      </div>

      <table border="1" cellPadding="10" style={{ background: '#fff', width: '100%', borderCollapse: 'collapse' }}>
        <thead style={{ backgroundColor: '#b0c4de', color: '#333' }}>
          <tr>
            <th>Day</th>
            <th>Date</th>
            <th>Topic</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map(task => (
            <tr key={task.dayNumber} style={{ backgroundColor: getRowColor(task.status) }}>
              <td>{task.dayNumber}</td>
              <td>{task.date}</td>
              <td>{task.topic}</td>
              <td>
                <select value={task.status} onChange={e => updateStatus(task.dayNumber, e.target.value)}>
                  <option value="Not Started">Not Started</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
