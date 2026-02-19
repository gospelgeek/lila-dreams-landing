import { useState, useEffect } from "react";

// ✏️ Cambia esta fecha al día de tu evento
const EVENT_DATE = new Date("2026-03-21T19:30:00");

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const calculateTimeLeft = (): TimeLeft => {
  const diff = EVENT_DATE.getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
};

const TimeBox = ({ value, label }: { value: number; label: string }) => (
  <div className="flex flex-col items-center">
    <div className="bg-card border border-border rounded-xl w-20 h-20 md:w-28 md:h-28 flex items-center justify-center shadow-lg">
      <span className="font-elegant text-3xl md:text-5xl font-semibold text-foreground">
        {String(value).padStart(2, "0")}
      </span>
    </div>
    <span className="mt-2 text-xs md:text-sm font-body text-muted-foreground uppercase tracking-widest">
      {label}
    </span>
  </div>
);

const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 md:py-28" style={{background: "linear-gradient(180deg, hsl(var(--background)) 0%, hsl(218,65%,88%) 40%, hsl(225,70%,80%) 60%, hsl(var(--background)) 100%)"}}>
      <div className="container mx-auto px-4 text-center">
        <p className="text-quince-rose font-elegant text-lg tracking-widest uppercase mb-2">
          Faltan
        </p>
        <h2 className="font-script text-4xl md:text-6xl text-foreground mb-12">
          Para el Gran Día
        </h2>

        <div className="flex justify-center gap-4 md:gap-6">
          <TimeBox value={timeLeft.days} label="Días" />
          <TimeBox value={timeLeft.hours} label="Horas" />
          <TimeBox value={timeLeft.minutes} label="Min" />
          <TimeBox value={timeLeft.seconds} label="Seg" />
        </div>
      </div>
    </section>
  );
};

export default Countdown;
