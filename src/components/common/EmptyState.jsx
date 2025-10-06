import { Compass } from 'lucide-react';

export default function EmptyState({ title, description, Icon = Compass }) {
    return (
        <div className="bg-white rounded-2xl shadow-xl p-12 text-center">
            <Icon className="w-24 h-24 text-indigo-300 mx-auto mb-6" />
            <h3 className="text-2xl font-bold text-gray-800 mb-4">{title}</h3>
            <p className="text-gray-600 text-lg">{description}</p>
        </div>
    );
}