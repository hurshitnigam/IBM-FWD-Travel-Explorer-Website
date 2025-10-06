import { useState, useEffect } from 'react';
import { fetchDestinationImages } from '../services/imageService';
import PhotoCard from './PhotoCard';
import LoadingSpinner from '../common/LoadingSpinner';

export default function PhotoGallery({ destination }) {
    const [images, setImages] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!destination) {
            setImages([]);
            return;
        }

        const loadImages = async () => {
            setLoading(true);
            const data = await fetchDestinationImages(destination);
            setImages(data);
            setLoading(false);
        };

        loadImages();
    }, [destination]);

    return (
        <div className="bg-white rounded-2xl shadow-xl p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">
                Explore Photos
            </h3>

            {loading ? (
                <LoadingSpinner />
            ) : images.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {images.map((img, idx) => (
                        <PhotoCard
                            key={idx}
                            image={img}
                            destinationName={destination.name}
                        />
                    ))}
                </div>
            ) : (
                <div className="text-center py-12 text-gray-500">
                    <p>No photos available</p>
                    <p className="text-sm mt-2">
                        Make sure to add your Unsplash API key
                    </p>
                </div>
            )}
        </div>
    );
}