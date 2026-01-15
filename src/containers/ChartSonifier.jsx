import { useRef, useState } from "react";
import Button from "../components/ui/Button";
import { Play, Square } from "lucide-react";

export default function ChartSonifier({ data = [] }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef(null);
  const timersRef = useRef([]);

  const stopAudio = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    audioCtxRef.current?.close();
    audioCtxRef.current = null;
    setIsPlaying(false);
  };

  const playSonification = () => {
    if (!data.length || isPlaying) return;

    setIsPlaying(true);
    audioCtxRef.current =
      new (window.AudioContext || window.webkitAudioContext)();

    data.forEach((point, index) => {
      const timer = setTimeout(() => {
        if (!audioCtxRef.current) return;

        const osc = audioCtxRef.current.createOscillator();
        const gain = audioCtxRef.current.createGain();

        osc.type = "sine";
        osc.frequency.value = Math.min(1200, 200 + point.amount / 5);

        gain.gain.value = 0.2;

        osc.connect(gain);
        gain.connect(audioCtxRef.current.destination);

        osc.start();
        gain.gain.exponentialRampToValueAtTime(
          0.001,
          audioCtxRef.current.currentTime + 0.4
        );
        osc.stop(audioCtxRef.current.currentTime + 0.4);

        if (index === data.length - 1) {
          setTimeout(stopAudio, 500);
        }
      }, index * 550);

      timersRef.current.push(timer);
    });
  };

  return (
    <section
      className="bg-gradient-to-br from-gray-900 to-gray-800 text-white p-6 rounded-2xl border border-blue-500 shadow-xl"
      aria-labelledby="audio-chart-title"
    >
      <h3 id="audio-chart-title" className="text-xl font-bold mb-2">
        Audio Spending Chart
      </h3>

      <p className="text-gray-300 mb-6 text-sm leading-relaxed">
        Hear your spending trends. Higher tones represent higher amounts.
      </p>

      <Button
        onClick={isPlaying ? stopAudio : playSonification}
        variant="primary"
        disabled={data.length === 0}
        aria-label="Play audio representation of spending"
        className="w-full flex items-center justify-center gap-3 py-4 text-lg"
      >
        {isPlaying ? <Square /> : <Play />}
        {isPlaying ? "Stop Audio Chart" : "Listen to Spending Trend"}
      </Button>
    </section>
  );
}
