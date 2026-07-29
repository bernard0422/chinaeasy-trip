import { useEffect, useState } from 'react';
import { Check, Hotel, Image, Map } from 'lucide-react';

const stages = [
  { label: 'Creating your itinerary', icon: Map },
  { label: 'Finding destination photos', icon: Image },
  { label: 'Preparing hotel suggestions', icon: Hotel },
];

export function LoadingState() {
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveStage((current) => Math.min(current + 1, stages.length - 1));
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="mt-8 bg-white rounded-lg shadow-md p-6 sm:p-10 text-center" aria-live="polite">
      <div className="w-14 h-14 border-4 border-[#0071C2] border-t-transparent rounded-full animate-spin mx-auto" />
      <h3 className="text-xl font-semibold text-gray-900 mt-5">{stages[activeStage].label}...</h3>
      <p className="text-gray-600 mt-1">Your personalized plan is being prepared</p>

      <ol className="mt-7 max-w-xl mx-auto grid sm:grid-cols-3 gap-3 text-left">
        {stages.map((stage, index) => {
          const Icon = stage.icon;
          const isComplete = index < activeStage;
          const isActive = index === activeStage;
          return (
            <li
              key={stage.label}
              className={`flex items-center gap-3 rounded-lg border p-3 ${
                isActive ? 'border-blue-300 bg-blue-50' : 'border-gray-200'
              }`}
            >
              <span className={`w-8 h-8 rounded-full flex items-center justify-center flex-none ${
                isComplete ? 'bg-green-100 text-green-700' : isActive ? 'bg-[#0071C2] text-white' : 'bg-gray-100 text-gray-400'
              }`}>
                {isComplete ? <Check className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
              </span>
              <span className="text-sm font-medium text-gray-700">{stage.label}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
