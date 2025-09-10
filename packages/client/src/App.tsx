import { useEffect, useState } from 'react';
import './App.css';
import { Button } from './components/ui/button';

function App() {
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('/api/hello')
      .then((response) => response.json())
      .then((data) => setMessage(data.message))
      .catch((error) => console.error('Error fetching message:', error));
  }, []);

  return (
    <div className="text-center">
      <p className="font-bold p-4 text-3xl">{message}</p>
      <Button className="m-4">Click Me</Button>
    </div>
  );
}

export default App;
