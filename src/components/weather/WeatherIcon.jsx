import { Sun, Cloud, CloudRain, Wind, Snowflake } from 'lucide-react';

export default function WeatherIcon({ condition, size = 16 }) {
    if (!condition) {
        return <Sun className={`w-${size} h-${size} text-yellow-400`} />;
    }

    const lower = condition.toLowerCase();

    if (lower.includes('rain') || lower.includes('drizzle')) {
        return <CloudRain className={`w-${size} h-${size} text-blue-400`} />;
    }
    if (lower.includes('cloud')) {
        return <Cloud className={`w-${size} h-${size} text-gray-400`} />;
    }
    if (lower.includes('snow')) {
        return <Snowflake className={`w-${size} h-${size} text-blue-300`} />;
    }
    if (lower.includes('wind')) {
        return <Wind className={`w-${size} h-${size} text-gray-500`} />;
    }

    return <Sun className={`w-${size} h-${size} text-yellow-400`} />;
}