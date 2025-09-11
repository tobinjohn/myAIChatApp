import { useEffect, useState } from 'react';
import './App.css';
import { Button } from './components/ui/button';
import { Textarea } from './components/ui/textarea';

function App() {
  const [chatResponse, setChatResponse] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('/api/hello')
      .then((response) => response.json())
      .then((data) => setChatResponse(data.message))
      .catch((error) => console.error('Error fetching message:', error));
  }, []);

  const submitNewMessage = async () => {
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: message,
          conversationId: '123e4567-e89b-12d3-a456-426614174000', // Example UUID
        }),
      });
      if (!response.body) throw new Error('No response body');
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      setChatResponse('');
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        setChatResponse(
          (prev) => prev + decoder.decode(value, { stream: true })
        );
      }
      setMessage('');
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value);
  };

  function handleKeyDown(e) {
    if (e.keyCode === 13 && !e.shiftKey) {
      e.preventDefault();
      submitNewMessage();
    }
  }

  return (
    <div className="text-center">
      <p className="font-bold p-4 text-xl">{chatResponse}</p>
      <Textarea
        className="m-4"
        placeholder="Type your message here..."
        value={message}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
      />
      <Button className="m-4" onClick={submitNewMessage}>
        Submit
      </Button>
    </div>
  );
}

export default App;
