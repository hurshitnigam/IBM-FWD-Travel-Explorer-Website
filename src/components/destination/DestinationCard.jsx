import { MapPin } from 'lucide-react';

export default function DestinationCard({ destination, isSelected, onClick }) {
    return (
        <button
            onClick={() => onClick(destination)}
            className={`w-full text-left p-4 rounded-xl transition-all transform hover:scale-105 ${isSelected
                    ? 'bg-indigo-600 text-white shadow-lg'
                    : 'bg-white hover:bg-indigo-50 shadow-md'
                }`}
        >
            <div className="flex items-start gap-3">
                <MapPin className={`w-5 h-5 mt-1 flex-shrink-0 ${isSelected ? 'text-white' : 'text-indigo-600'
                    }`} />
                <div className="flex-1">
                    <h3 className="font-bold text-lg">{destination.name}</h3>
                    <p className={`text-sm ${isSelected ? 'text-indigo-100' : 'text-gray-600'
                        }`}>
                        {destination.country}
                    </p>
                    <p className={`text-xs mt-1 ${isSelected ? 'text-indigo-200' : 'text-gray-500'
                        }`}>
                        {destination.description}
                    </p>
                </div>
            </div>
        </button>
    );
}