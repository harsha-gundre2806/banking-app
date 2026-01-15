import React, { useState } from 'react';
import Button from '../components/ui/Button';
import { Play, Square } from 'lucide-react';

export default function ChartSonifier({ data }) {
  const [isPlaying, setIsPlaying] = useState(false);

  const playSonification = () => {
    setIsPlaying(true);
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    
    data.forEach((point, index) => {
      setTimeout(() => {
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        oscillator.type = 'sine';
        // Map transaction amount to frequency (Higher amount = Higher pitch)
        oscillator.frequency.setValueAtTime(200 + (point.amount / 10), audioCtx.currentTime);
        
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        oscillator.start();
        gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.5);
        oscillator.stop(audioCtx.currentTime + 0.5);
        
        if (index === data.length - 1) setIsPlaying(false);
      }, index * 600);
    });
  };

  return (
    <div className="bg-gray-900 text-white p-6 rounded-xl border-4 border-blue-400">
      <h3 className="text-xl font-bold mb-2">Audio Spending Chart</h3>
      <p className="text-gray-400 mb-6 text-sm">
        Converts your weekly spending into musical tones. High tones represent higher spending.
      </p>
      
      <Button 
        onClick={playSonification} 
        variant="primary" 
        className="w-full flex justify-center items-center gap-2 py-4"
        ariaLabel="Play audio representation of spending chart"
      >
        {isPlaying ? <Square fill="white" /> : <Play fill="white" />}
        {isPlaying ? "Playing Audio Chart..." : "Listen to Spending Trend"}
      </Button>
    </div>
  );
}