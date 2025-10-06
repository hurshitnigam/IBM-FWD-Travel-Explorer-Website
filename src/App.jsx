import { useState, useMemo } from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import DestinationList from './components/destination/DestinationList';
import DestinationDetail from './components/destination/DestinationDetail';
import WeatherCard from './components/weather/WeatherCard';
import PhotoGallery from './components/gallery/PhotoGallery';
import EmptyState from './components/common/EmptyState';
import { destinations } from './data/destinations';
import { useWeather } from './components/hooks/useWeather';

export default function App() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedDestination, setSelectedDestination] = useState(null);

    const { weatherData, loading: weatherLoading } = useWeather(selectedDestination);

    const filteredDestinations = useMemo(() => {
        return destinations.filter(dest =>
            dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            dest.country.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [searchQuery]);

    const handleDestinationSelect = (destination) => {
        setSelectedDestination(destination);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex flex-col">
            <Header
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
            />

            <main className="flex-grow">
                <div className="max-w-7xl mx-auto px-4 py-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <DestinationList
                            destinations={filteredDestinations}
                            selectedDestination={selectedDestination}
                            onDestinationSelect={handleDestinationSelect}
                        />

                        <div className="lg:col-span-2">
                            {selectedDestination ? (
                                <div className="space-y-6">
                                    <DestinationDetail destination={selectedDestination} />
                                    <WeatherCard
                                        weatherData={weatherData}
                                        loading={weatherLoading}
                                    />
                                    <PhotoGallery destination={selectedDestination} />
                                </div>
                            ) : (
                                <EmptyState
                                    title="Start Your Journey"
                                    description="Select a destination from the list to explore beautiful photos and check the current weather conditions."
                                />
                            )}
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}