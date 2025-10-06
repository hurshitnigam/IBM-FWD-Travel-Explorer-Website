import { MapPin } from 'lucide-react';

export default function DestinationDetail({ destination }) {
    return (
        <div className="bg-white rounded-2xl shadow-xl p-6">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
                {destination.name}
            </h2>
            <p className="text-gray-600 flex items-center gap-2 mb-4">
                <MapPin className="w-4 h-4" />
                {destination.country}
            </p>
            <p className="text-gray-700 mb-4">{destination.description}</p>

            <div className="mt-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    Top Highlights
                </h3>
                <ul className="space-y-2">
                    {destination.highlights.map((highlight, idx) => (
                        <li key={idx} className="text-gray-600 flex items-center gap-2">
                            <span className="text-indigo-600">•</span>
                            {highlight}
                        </li>
                    ))}
                </ul>
            </div>

            <div className="mt-4 p-4 bg-indigo-50 rounded-lg">
                <p className="text-sm text-gray-700">
                    <span className="font-semibold text-indigo-600">Best Time to Visit:</span>
                    {' '}{destination.bestTime}
                </p>
            </div>
        </div>
    );
}