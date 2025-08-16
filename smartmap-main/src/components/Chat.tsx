import React, { useState } from 'react';
import { AstronomyInfo } from './AstronomyInfo';
import { WeatherInfo } from './WeatherInfo';
import { Send } from 'lucide-react';

interface ChatProps {
  onSendMessage: (message: string) => void;
  messages: Array<{
    text: string;
    isUser: boolean;
    status?: 'sending' | 'sent' | 'error';
  }>;
  isLoading: boolean;
}

export function Chat({ onSendMessage, messages, isLoading }: ChatProps) {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSendMessage(input);
      setInput('');
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="bg-blue-600 p-4 text-white">
        <h2 className="text-lg font-semibold">Navigation Assistant</h2>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[90%] rounded-lg p-3 ${
                message.isUser
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-800'
              }`}
            >
              {/* Astronomy message detection and rendering */}
              {message.text.startsWith('Astronomy for') ? (() => {
                // Extract values from message.text
                const sunrise = message.text.match(/Sunrise: ([^\n]+)/)?.[1];
                const sunset = message.text.match(/Sunset: ([^\n]+)/)?.[1];
                const solarNoon = message.text.match(/Solar Noon: ([^\n]+)/)?.[1];
                const dayLength = message.text.match(/Day Length: ([^\n]+)/)?.[1];
                const moonPhase = message.text.match(/Moon Phase: ([^\n]+)/)?.[1];
                if (sunrise && sunset && solarNoon && dayLength && moonPhase) {
                  return <AstronomyInfo sunrise={sunrise} sunset={sunset} solarNoon={solarNoon} dayLength={dayLength} moonPhase={moonPhase} />;
                }
                return <div className="whitespace-pre-wrap">{message.text}</div>;
              })()
              : message.text.startsWith('Weather for') ? (() => {
                // Extract values from message.text
                const temperature = Number(message.text.match(/Temperature: ([^°]+)/)?.[1]);
                const windspeed = Number(message.text.match(/Windspeed: ([^ ]+)/)?.[1]);
                const winddirection = Number(message.text.match(/Wind direction: ([^°]+)/)?.[1]);
                const time = message.text.match(/Time: ([^\n]+)/)?.[1];
                const timezone = message.text.match(/Timezone: ([^\n]+)/)?.[1];
                if (!isNaN(temperature) && !isNaN(windspeed) && !isNaN(winddirection) && time && timezone) {
                  return <WeatherInfo temperature={temperature} windspeed={windspeed} winddirection={winddirection} time={time} timezone={timezone} />;
                }
                return <div className="whitespace-pre-wrap">{message.text}</div>;
              })()
              : <div className="whitespace-pre-wrap">{message.text}</div>}
              {message.status === 'sending' && (
                <div className="text-xs opacity-70 mt-1">Sending...</div>
              )}
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="p-4 border-t border-gray-200">
        <div className="flex space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about a location or get directions..."
            className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading}
            className="p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 transition-colors duration-200"
          >
            <Send size={20} />
          </button>
        </div>
      </form>
    </div>
  );
}