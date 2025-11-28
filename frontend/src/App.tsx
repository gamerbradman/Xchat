import { useEffect, useRef, useState } from 'react';
import { Onboarding } from './components/Onboarding';
import { ChatRoom } from './components/ChatRoom';
import { Spreadsheet } from './components/Spreadsheet';

interface Message {
  sender: string;
  text: string;
  isMe: boolean;
  timestamp: number;
}

function App() {
  const [step, setStep] = useState<'onboarding' | 'chat'>('onboarding');
  const [username, setUsername] = useState('');
  const [room, setRoom] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [panic, setPanic] = useState(false);
  const socketRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPanic(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleJoin = (user: string, roomId: string) => {
    setUsername(user);
    setRoom(roomId);
    setStep('chat');
  };

  const handleLeave = () => {
    if (socketRef.current) {
      socketRef.current.close();
    }
    setMessages([]);
    setStep('onboarding');
    setRoom('');
  };

  const handleSendMessage = (text: string) => {
    if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
      const payload = {
        type: "chat",
        payload: {
          message: JSON.stringify({
            sender: username,
            text: text
          })
        }
      };
      socketRef.current.send(JSON.stringify(payload));
    }
  };

  useEffect(() => {
    if (step === 'chat' && room) {
      const ws = new WebSocket('wss://xchat-qgku.onrender.com');
      socketRef.current = ws;

      ws.onopen = () => {
        // Send join message
        ws.send(JSON.stringify({
          type: "join",
          payload: {
            room: room
          }
        }));
      };

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          // Wait, if event.data is "{\"sender\":\"Alice\",\"text\":\"Hi\"}",
          // JSON.parse(event.data) returns the object {sender: "Alice", text: "Hi"}.

          const parsedData = typeof data === 'string' ? JSON.parse(data) : data;

          setMessages((prev) => [
            ...prev,
            {
              sender: parsedData.sender,
              text: parsedData.text,
              isMe: parsedData.sender === username,
              timestamp: Date.now()
            }
          ]);
        } catch (error) {
          console.error("Failed to parse message:", error);
        }
      };

      ws.onclose = () => {
        console.log("Disconnected");
      };

      return () => {
        ws.close();
      };
    }
  }, [step, room, username]);

  if (panic) {
    return <Spreadsheet />;
  }

  return (
    <>
      {step === 'onboarding' ? (
        <Onboarding onJoin={handleJoin} />
      ) : (
        <ChatRoom
          username={username}
          room={room}
          messages={messages}
          onSendMessage={handleSendMessage}
          onLeave={handleLeave}
        />
      )}
    </>
  );
}

export default App;
