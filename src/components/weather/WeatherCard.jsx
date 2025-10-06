import { Cloud, Wind, Droplets, Eye } from 'lucide-react';
import WeatherIcon from './WeatherIcon';
import LoadingSpinner from '../common/LoadingSpinner';

export default function WeatherCard({ weatherData, loading }) {
    if (loading) {
        return (
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-xl p-6 text-white">
                <LoadingSpinner size="sm" />
            </div>
        );
    }

    if (!weatherData || !weatherData.main) {
        return null;
    }

    return (
        <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-xl p-6 text-white">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Cloud className="w-6 h-6" />
                Current Weather
            </h3>

            <div className="grid grid-cols-2 gap-6">
                <div className="flex flex-col items-center justify-center">
                    <WeatherIcon
                        condition={weatherData.weather?.[0]?.main}
                        size={16}
                    />
                    <p className="text-5xl font-bold mt-4">
                        {Math.round(weatherData.main.temp)}°C
                    </p>
                    <p className="text-lg capitalize mt-2 text-blue-100">
                        {weatherData.weather?.[0]?.description || 'Clear'}
                    </p>
                </div>

                <div className="space-y-4">
                    <div className="flex items-center gap-3">
                        <Wind className="w-6 h-6" />
                        <div>
                            <p className="text-sm text-blue-100">Wind Speed</p>
                            <p className="text-lg font-semibold">
                                {weatherData.wind?.speed || 0} m/s
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <Droplets className="w-6 h-6" />
                        <div>
                            <p className="text-sm text-blue-100">Humidity</p>
                            <p className="text-lg font-semibold">
                                {weatherData.main.humidity}%
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <Eye className="w-6 h-6" />
                        <div>
                            <p className="text-sm text-blue-100">Feels Like</p>
                            <p className="text-lg font-semibold">
                                {Math.round(weatherData.main.feels_like)}°C
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}