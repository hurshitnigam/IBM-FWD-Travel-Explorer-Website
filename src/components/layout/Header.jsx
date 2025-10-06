import { Compass } from 'lucide-react';
import SearchBar from '../common/SearchBar';

export default function Header({ searchQuery, onSearchChange }) {
    return (
        <header className="bg-white shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 py-6">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <Compass className="w-8 h-8 text-indigo-600" />
                        <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                            Travel Explorer
                        </h1>
                    </div>
                    <p className="hidden md:block text-gray-600 text-sm">
                        Discover amazing destinations worldwide
                    </p>
                </div>

                <SearchBar
                    value={searchQuery}
                    onChange={onSearchChange}
                    placeholder="Search destinations..."
                />
            </div>
        </header>
    );
}