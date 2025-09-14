
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createChat } from '../services/geminiService';
import type { Chat } from '@google/genai';
import type { ChatMessage } from '../types';
import PageTitle from '../components/PageTitle';

const Chatbot: React.FC = () => {
    const [chat, setChat] = useState<Chat | null>(null);
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [currentInput, setCurrentInput] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const chatWindowRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const agrichat = createChat();
        setChat(agrichat);
        setMessages([
            { sender: 'bot', text: 'Hello! I am AgriBot, your personal farming assistant. How can I help you today?' }
        ]);
    }, []);

    useEffect(() => {
        if (chatWindowRef.current) {
            chatWindowRef.current.scrollTop = chatWindowRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSendMessage = useCallback(async () => {
        if (!currentInput.trim() || !chat || isLoading) return;

        const userMessage: ChatMessage = { sender: 'user', text: currentInput };
        setMessages(prev => [...prev, userMessage]);
        const messageToSend = currentInput;
        setCurrentInput('');
        setIsLoading(true);

        try {
            const stream = await chat.sendMessageStream({ message: messageToSend });
            let botResponse = '';
            setMessages(prev => [...prev, { sender: 'bot', text: '' }]);

            for await (const chunk of stream) {
                botResponse += chunk.text;
                setMessages(prev => {
                    const newMessages = [...prev];
                    newMessages[newMessages.length - 1] = { ...newMessages[newMessages.length - 1], text: botResponse };
                    return newMessages;
                });
            }

        } catch (error) {
            console.error("Error sending message:", error);
            setMessages(prev => [...prev, { sender: 'bot', text: 'Sorry, I encountered an error. Please try again.' }]);
        } finally {
            setIsLoading(false);
        }

    }, [currentInput, chat, isLoading]);

    return (
        <div className="max-w-4xl mx-auto">
            <PageTitle 
                title="AI Farming Assistant"
                subtitle="Ask me anything about farming, crops, pests, or market prices!"
            />
            <div className="bg-white rounded-xl shadow-lg flex flex-col h-[70vh]">
                <div ref={chatWindowRef} className="flex-grow p-6 overflow-y-auto space-y-4">
                    {messages.map((msg, index) => (
                        <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-lg px-4 py-2 rounded-xl whitespace-pre-wrap ${msg.sender === 'user' ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-800'}`}>
                                {msg.text || <span className="inline-block w-2 h-4 bg-gray-400 animate-pulse rounded-sm"></span>}
                            </div>
                        </div>
                    ))}
                     {isLoading && messages[messages.length-1].sender === 'user' && (
                        <div className="flex justify-start">
                             <div className="max-w-lg px-4 py-2 rounded-xl bg-gray-200 text-gray-800">
                                <span className="inline-block w-2 h-4 bg-gray-400 animate-pulse rounded-sm"></span>
                             </div>
                        </div>
                    )}
                </div>
                <div className="border-t p-4 bg-gray-50 rounded-b-xl">
                    <div className="flex items-center space-x-3">
                        <input type="text" value={currentInput} onChange={(e) => setCurrentInput(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()} placeholder="Type your question here..." className="flex-grow w-full px-4 py-2 bg-white border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-green-500" disabled={isLoading}/>
                        <button onClick={handleSendMessage} disabled={isLoading || !currentInput.trim()} className="bg-green-600 text-white rounded-full p-3 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200 flex-shrink-0">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Chatbot;
