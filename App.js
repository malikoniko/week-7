import React, { useState, useEffect } from 'react';

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });

  const [text, setText] = useState('');
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}м ${secs}с`;
  };

  const total = todos.length;
  const completedCount = todos.filter(t => t.completed).length;
  const progressPercentage = total === 0 ? 0 : Math.round((completedCount / total) * 100);

  function addTodo() {
    if (text.trim()) {
      setTodos([...todos, { id: Date.now(), text: text, completed: false }]);
      setText('');
    }
  }

  function editTodo(id) {
    const newText = prompt("Редактировать мечту: ✨");
    if (newText) {
      setTodos(todos.map(t => t.id === id ? { ...t, text: newText } : t));
    }
  }

  function toggleTodo(id) {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  }

  function deleteTodo(id) {
    setTodos(todos.filter(t => t.id !== id));
  }

  const sortedTodos = [...todos].sort((a, b) => a.completed - b.completed);

  
  const styles = {
    wrapper: {
      minHeight: '100vh',
      backgroundColor: '#fff0f5', 
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      fontFamily: '"Georgia", serif',
    },
    container: {
      backgroundColor: '#ffffff',
      padding: '40px',
      borderRadius: '40px',
      boxShadow: '0 10px 30px rgba(255, 182, 193, 0.4)',
      border: '3px dotted #ffc0cb',
      width: '450px',
      textAlign: 'center',
      color: '#d87093',
    },
    header: {
      fontSize: '2.5rem',
      marginBottom: '10px',
      color: '#d87093',
      textShadow: '1px 1px 2px #fff',
    },
    timer: {
      fontSize: '0.9rem',
      fontStyle: 'italic',
      color: '#ffb6c1',
      marginBottom: '20px',
    },
    stats: {
      display: 'flex',
      justifyContent: 'space-around',
      background: '#fffafa',
      padding: '15px',
      borderRadius: '25px',
      border: '1px solid #ffe4e1',
      marginBottom: '25px',
      fontSize: '0.85rem',
    },
    input: {
      padding: '12px 20px',
      borderRadius: '25px',
      border: '2px solid #ffc0cb',
      outline: 'none',
      width: '60%',
      fontFamily: 'inherit',
      color: '#776e65',
      backgroundColor: '#fff',
    },
    addButton: {
      padding: '12px 20px',
      borderRadius: '25px',
      border: 'none',
      backgroundColor: '#ffb6c1',
      color: 'white',
      fontWeight: 'bold',
      cursor: 'pointer',
      marginLeft: '10px',
      boxShadow: '0 4px 10px rgba(255, 182, 193, 0.5)',
    },
    todoItem: {
      background: '#fff',
      margin: '15px 0',
      padding: '12px 20px',
      borderRadius: '20px',
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      border: '1px solid #fff0f5',
      boxShadow: '0 2px 10px rgba(0,0,0,0.02)',
      transition: '0.3s',
    },
    todoText: {
      flexGrow: 1,
      textAlign: 'left',
      cursor: 'pointer',
      fontSize: '1.1rem',
    },
    actionBtn: {
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      fontSize: '1.2rem',
      color: '#ffc0cb',
    }
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.container}>
        <h1 style={styles.header}>Malika's To-do 🎀</h1>

        <div style={styles.timer}>
          Вы в приложениии: {formatTime(seconds)} ✨
        </div>

        <div style={styles.stats}>
          <span>💕 {total}</span>
          <span>✅ {completedCount}</span>
          <span>📈 {progressPercentage}%</span>
        </div>

        <div style={{ marginBottom: '30px' }}>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Что нужно сделать? ✨"
            style={styles.input}
          />
          <button onClick={addTodo} style={styles.addButton}>OK 🧸</button>
        </div>

        <ul style={{ listStyle: 'none', padding: 0 }}>
          {sortedTodos.map(todo => (
            <li key={todo.id} style={styles.todoItem}>
              <span
                onClick={() => toggleTodo(todo.id)}
                style={{
                  ...styles.todoText,
                  textDecoration: todo.completed ? 'line-through' : 'none',
                  color: todo.completed ? '#e6e6e6' : '#d87093',
                }}
              >
                {todo.completed ? '🌸 ' : '🎀 '} {todo.text}
              </span>
              <button onClick={() => editTodo(todo.id)} style={styles.actionBtn} title="Правка">✏️</button>
              <button onClick={() => deleteTodo(todo.id)} style={{...styles.actionBtn, color: '#ffb6c1'}} title="Удалить">🤍</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;