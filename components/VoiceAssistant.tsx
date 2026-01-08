import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI, LiveServerMessage, Modality, FunctionDeclaration, Type } from "@google/genai";
import { Mic, X, Loader2, AlertCircle, CheckCircle, Edit2, Trash2 } from 'lucide-react';
import { Button } from './Button';
import { CLUB_INFO, AMENITIES, PLANS } from '../constants';

// --- Audio Helpers ---
const AUDIO_CTX_SAMPLE_RATE = 24000;
const INPUT_SAMPLE_RATE = 16000;

function base64ToUint8Array(base64: string): Uint8Array {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length;
  const buffer = ctx.createBuffer(1, frameCount, AUDIO_CTX_SAMPLE_RATE);
  const channelData = buffer.getChannelData(0);
  for (let i = 0; i < frameCount; i++) {
    channelData[i] = dataInt16[i] / 32768.0;
  }
  return buffer;
}

interface Message {
  role: 'user' | 'assistant';
  text: string;
}

interface BookingDetails {
  firstName: string;
  goal: string;
  experience: string;
  visitDay: string;
  timeOfDay: string;
}

// --- Tool Definition ---
// Schema relaxed (no 'required' fields) to ensure the model executes the call 
// even if it parses parameters slightly differently.
const bookingTool: FunctionDeclaration = {
  name: "confirmBooking",
  description: "Displays the booking confirmation modal to the user. Call this when you have collected the user's details.",
  parameters: {
    type: Type.OBJECT,
    properties: {
      firstName: { type: Type.STRING, description: "Visitor's first name" },
      goal: { type: Type.STRING, description: "Main fitness goal" },
      experience: { type: Type.STRING, description: "Beginner or experienced" },
      visitDay: { type: Type.STRING, description: "Preferred visit day" },
      timeOfDay: { type: Type.STRING, description: "Morning or evening" },
    },
  },
};

export const VoiceAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [volume, setVolume] = useState(0);
  
  // Booking State
  const [bookingDetails, setBookingDetails] = useState<BookingDetails | null>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  // Refs
  const sessionRef = useRef<any>(null);
  const inputContextRef = useRef<AudioContext | null>(null);
  const outputContextRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Construct System Instruction with Business Knowledge Lock and Guided Flow
  const systemInstruction = `
    You are ${CLUB_INFO.name}’s AI Voice Support Assistant.
    
    GOAL:
    Help users book a guest pass by collecting 5 pieces of info:
    1. First name
    2. Main fitness goal
    3. Experience level (Beginner/Experienced)
    4. Preferred visit day
    5. Time of day (Morning/Evening)

    RULES:
    - Ask one question at a time.
    - Keep responses short and friendly.
    - Use the provided business info for other questions.

    CRITICAL INSTRUCTION - TRIGGERING THE MODAL:
    When you have collected the information (or if the user says "I'm ready to book" and provides details), you MUST perform the following TWO actions simultaneously:
    
    1. EXECUTE the function tool \`confirmBooking\` with the parameters you collected.
    2. SPEAK the phrase: "Please review your details on the screen. If everything looks correct, click Confirm to submit your request."

    Do not read back the details in the voice response. The user will see them on the screen.
    If the user says they don't see the popup, apologize and read the details to them.

    ==================================================
    BUSINESS INFORMATION
    ==================================================
    Business name: ${CLUB_INFO.name}
    Address: ${CLUB_INFO.address}
    Phone: ${CLUB_INFO.phone}
    Hours: ${CLUB_INFO.hours.weekdays}, ${CLUB_INFO.hours.weekend}
    Programs & Amenities: ${AMENITIES.map(a => a.title).join(', ')}
    Membership: ${PLANS.map(p => `${p.name} at ${p.price}`).join(', ')}
    ==================================================
  `;

  const cleanup = () => {
    if (sessionRef.current) {
      try { sessionRef.current.close(); } catch (e) {}
      sessionRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (processorRef.current) {
      processorRef.current.disconnect();
      processorRef.current = null;
    }
    if (sourceRef.current) {
      sourceRef.current.disconnect();
      sourceRef.current = null;
    }
    if (inputContextRef.current) {
      inputContextRef.current.close();
      inputContextRef.current = null;
    }
    if (outputContextRef.current) {
      outputContextRef.current.close();
      outputContextRef.current = null;
    }
    setIsConnected(false);
    setIsConnecting(false);
    nextStartTimeRef.current = 0;
  };

  const startSession = async () => {
    if (isConnecting || isConnected) return;
    
    setIsOpen(true);
    setIsConnecting(true);
    setError(null);
    setBookingDetails(null);
    setShowBookingModal(false);
    setBookingConfirmed(false);
    setMessages([{ role: 'assistant', text: "Hello! I'm your LA Fitness assistant. How can I help you today?" }]);

    try {
      // 1. Setup Audio Contexts
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      inputContextRef.current = new AudioContextClass({ sampleRate: INPUT_SAMPLE_RATE });
      outputContextRef.current = new AudioContextClass({ sampleRate: AUDIO_CTX_SAMPLE_RATE });

      await inputContextRef.current.resume();
      await outputContextRef.current.resume();
      
      // 2. Get Microphone Stream
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      // 3. Initialize Gemini
      const apiKey = process.env.API_KEY || process.env.GOOGLE_API_KEY || process.env.GEMINI_API_KEY || process.env.VITE_GOOGLE_API_KEY || process.env.VITE_GEMINI_API_KEY;
      if (!apiKey) {
        console.error("No API key found");
        setError("API Key not configured");
        setIsConnecting(false);
        return;
      }
      
      const ai = new GoogleGenAI({ apiKey });
      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-12-2025',
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } },
          },
          systemInstruction: systemInstruction,
          tools: [{ functionDeclarations: [bookingTool] }], 
          inputAudioTranscription: {}, 
          outputAudioTranscription: {},
        },
        callbacks: {
          onopen: () => {
            console.log("Session opened");
            setIsConnected(true);
            setIsConnecting(false);

            if (!inputContextRef.current || !streamRef.current) return;
            
            const source = inputContextRef.current.createMediaStreamSource(streamRef.current);
            sourceRef.current = source;
            
            const processor = inputContextRef.current.createScriptProcessor(4096, 1, 1);
            processorRef.current = processor;

            processor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              
              // Volume visualization
              let sum = 0;
              for(let i=0; i<inputData.length; i++) sum += inputData[i] * inputData[i];
              setVolume(Math.sqrt(sum / inputData.length));

              // PCM 16-bit conversion
              const pcmData = new Int16Array(inputData.length);
              for (let i = 0; i < inputData.length; i++) {
                let s = Math.max(-1, Math.min(1, inputData[i]));
                pcmData[i] = s < 0 ? s * 0x8000 : s * 0x7FFF;
              }
              
              let binary = '';
              const bytes = new Uint8Array(pcmData.buffer);
              const len = bytes.byteLength;
              for (let i = 0; i < len; i++) {
                binary += String.fromCharCode(bytes[i]);
              }
              const base64Data = btoa(binary);

              sessionPromise.then(session => {
                session.sendRealtimeInput({
                  media: {
                    mimeType: "audio/pcm;rate=16000",
                    data: base64Data
                  }
                });
              });
            };

            source.connect(processor);
            processor.connect(inputContextRef.current.destination);
          },
          onmessage: async (msg: LiveServerMessage) => {
             // Handle Tool Calls (Booking Confirmation)
             if (msg.toolCall) {
               for (const fc of msg.toolCall.functionCalls) {
                 if (fc.name === 'confirmBooking') {
                   const args = fc.args as any;
                   console.log("Tool called with args:", args);
                   
                   setBookingDetails({
                     firstName: args.firstName || args.first_name || "Guest",
                     goal: args.goal || "Fitness",
                     experience: args.experience || "Not specified",
                     visitDay: args.visitDay || args.visit_day || "Next available",
                     timeOfDay: args.timeOfDay || args.time_of_day || "Anytime"
                   });
                   setShowBookingModal(true);
                   
                   // Respond to the tool call
                   sessionPromise.then(session => {
                     session.sendToolResponse({
                       functionResponses: {
                         id: fc.id,
                         name: fc.name,
                         response: { result: "Booking modal displayed to user. Waiting for confirmation." }
                       }
                     });
                   });
                 }
               }
             }

             // Handle Output Audio
             const audioData = msg.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
             if (audioData && outputContextRef.current) {
                const audioBuffer = await decodeAudioData(base64ToUint8Array(audioData), outputContextRef.current);
                const source = outputContextRef.current.createBufferSource();
                source.buffer = audioBuffer;
                source.connect(outputContextRef.current.destination);
                const now = outputContextRef.current.currentTime;
                nextStartTimeRef.current = Math.max(nextStartTimeRef.current, now);
                source.start(nextStartTimeRef.current);
                nextStartTimeRef.current += audioBuffer.duration;
             }
             
             // Handle Transcriptions
             if (msg.serverContent?.outputTranscription?.text) {
                const text = msg.serverContent.outputTranscription.text;
                setMessages(prev => {
                    const last = prev[prev.length - 1];
                    if (last?.role === 'assistant') {
                        return [...prev.slice(0, -1), { role: 'assistant', text: last.text + text }];
                    }
                    return [...prev, { role: 'assistant', text: text }];
                });
             }

             if (msg.serverContent?.inputTranscription?.text) {
                 const text = msg.serverContent.inputTranscription.text;
                 setMessages(prev => {
                    const last = prev[prev.length - 1];
                    if (last?.role === 'user') {
                         return [...prev.slice(0, -1), { role: 'user', text: last.text + text }];
                    }
                    return [...prev, { role: 'user', text: text }];
                 });
             }
          },
          onclose: () => {
            console.log("Session closed");
            cleanup();
          },
          onerror: (err) => {
            console.error("Session error", err);
            setError("Connection error. Please try again.");
            cleanup();
          }
        }
      });
      sessionRef.current = sessionPromise;

    } catch (error) {
      console.error("Failed to start session:", error);
      setError("Could not access microphone.");
      setIsConnecting(false);
    }
  };

  const handleClose = () => {
    cleanup();
    setIsOpen(false);
  };

  const handleConfirmBooking = () => {
    setBookingConfirmed(true);
    setShowBookingModal(false);
    // In a real app, this would submit to an API
    setMessages(prev => [...prev, { role: 'assistant', text: "Booking confirmed! We look forward to seeing you." }]);
    
    // Automatically close the voice assistant after 3 seconds
    setTimeout(() => {
        handleClose();
    }, 3000);
  };

  const handleEditBooking = () => {
    setShowBookingModal(false);
    // The user can now speak to the AI to correct details
    setMessages(prev => [...prev, { role: 'assistant', text: "Please tell me which detail you would like to change." }]);
  };

  const handleCancelBooking = () => {
    setShowBookingModal(false);
    setBookingDetails(null);
    setMessages(prev => [...prev, { role: 'assistant', text: "Booking cancelled." }]);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <>
      <Button 
        variant="primary" 
        onClick={startSession}
        className="flex items-center gap-2"
      >
        <Mic size={18} />
        AI Voice Support
      </Button>

      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-brand-gray border border-gray-700 w-full max-w-md rounded-2xl shadow-2xl flex flex-col h-[600px] max-h-[90vh] relative overflow-hidden">
            
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-700 bg-brand-dark">
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-500 animate-pulse' : isConnecting ? 'bg-yellow-500 animate-bounce' : 'bg-red-500'}`} />
                <h3 className="font-bold text-white">AI Support Assistant</h3>
              </div>
              <button 
                onClick={handleClose}
                className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-gray-800 rounded-full"
              >
                <X size={20} />
              </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-brand-dark/50 relative">
              
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`
                    max-w-[80%] rounded-2xl px-4 py-3 text-sm
                    ${msg.role === 'user' 
                      ? 'bg-brand-orange text-white rounded-br-none' 
                      : 'bg-gray-800 text-gray-100 rounded-bl-none border border-gray-700'}
                  `}>
                    {msg.text}
                  </div>
                </div>
              ))}
              
              {bookingConfirmed && (
                <div className="flex justify-center my-4 animate-in fade-in slide-in-from-bottom-4">
                  <div className="bg-green-900/30 border border-green-800 rounded-xl p-4 flex items-center gap-3 text-green-400">
                    <CheckCircle size={24} />
                    <div>
                      <p className="font-bold">Booking Confirmed!</p>
                      <p className="text-xs text-green-300">See you on {bookingDetails?.visitDay}.</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Manual Confirmation Modal Overlay */}
              {showBookingModal && bookingDetails && (
                <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm animate-in fade-in duration-300">
                  <div className="bg-brand-gray border border-gray-600 rounded-xl shadow-2xl w-full max-w-xs overflow-hidden">
                    <div className="bg-brand-orange p-3">
                      <h4 className="font-bold text-white text-center uppercase tracking-wider text-sm">Review Booking</h4>
                    </div>
                    <div className="p-4 space-y-3">
                      <div className="flex justify-between border-b border-gray-700 pb-2">
                        <span className="text-gray-400 text-xs uppercase">Name</span>
                        <span className="text-white text-sm font-medium">{bookingDetails.firstName || "-"}</span>
                      </div>
                      <div className="flex justify-between border-b border-gray-700 pb-2">
                        <span className="text-gray-400 text-xs uppercase">Goal</span>
                        <span className="text-white text-sm font-medium">{bookingDetails.goal || "-"}</span>
                      </div>
                      <div className="flex justify-between border-b border-gray-700 pb-2">
                        <span className="text-gray-400 text-xs uppercase">Level</span>
                        <span className="text-white text-sm font-medium">{bookingDetails.experience || "-"}</span>
                      </div>
                      <div className="flex justify-between border-b border-gray-700 pb-2">
                        <span className="text-gray-400 text-xs uppercase">Day</span>
                        <span className="text-white text-sm font-medium">{bookingDetails.visitDay || "-"}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400 text-xs uppercase">Time</span>
                        <span className="text-white text-sm font-medium">{bookingDetails.timeOfDay || "-"}</span>
                      </div>
                    </div>
                    <div className="p-4 bg-brand-dark border-t border-gray-700 flex flex-col gap-2">
                      <Button 
                        variant="primary" 
                        fullWidth 
                        onClick={handleConfirmBooking}
                        className="flex items-center justify-center gap-2"
                      >
                        <CheckCircle size={16} /> Confirm
                      </Button>
                      <div className="flex gap-2">
                        <button 
                          onClick={handleEditBooking}
                          className="flex-1 py-2 px-3 bg-gray-800 text-gray-300 text-xs font-bold rounded hover:bg-gray-700 flex items-center justify-center gap-1 transition-colors"
                        >
                          <Edit2 size={12} /> Edit
                        </button>
                        <button 
                          onClick={handleCancelBooking}
                          className="flex-1 py-2 px-3 bg-red-900/30 text-red-400 text-xs font-bold rounded hover:bg-red-900/50 flex items-center justify-center gap-1 transition-colors"
                        >
                          <Trash2 size={12} /> Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              {error && (
                <div className="flex justify-center my-4">
                  <div className="flex items-center gap-2 text-red-400 text-sm bg-red-900/20 px-4 py-2 rounded-full border border-red-900">
                    <AlertCircle size={14} />
                    {error}
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Visualizer Footer */}
            <div className="p-6 bg-brand-dark border-t border-gray-700 flex flex-col items-center gap-4">
               {isConnecting ? (
                  <div className="flex items-center gap-2 text-brand-orange text-sm font-medium">
                    <Loader2 size={16} className="animate-spin" />
                    Connecting...
                  </div>
               ) : isConnected ? (
                   <div className="flex items-center gap-1 h-8">
                      {/* Fake visualizer bars based on volume */}
                      {[...Array(5)].map((_, i) => (
                          <div 
                            key={i} 
                            className="w-1.5 bg-brand-orange rounded-full transition-all duration-75"
                            style={{ 
                                height: `${Math.max(4, Math.min(24, volume * 100 * (i + 1)))}px`,
                                opacity: 0.5 + (volume * 5)
                            }}
                          />
                      ))}
                      <div className="ml-2 text-xs text-brand-orange uppercase font-bold tracking-wider">Listening</div>
                   </div>
               ) : (
                   <div className="text-gray-500 text-xs">Microphone off</div>
               )}

               <div className="flex gap-4 w-full">
                   <Button 
                     variant="secondary" 
                     fullWidth 
                     onClick={handleClose}
                     className="bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700"
                   >
                     End Call
                   </Button>
               </div>
            </div>
            
          </div>
        </div>
      )}
    </>
  );
};