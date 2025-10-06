import DestinationCard from './DestinationCard';

export default function DestinationList({
    destinations,
    selectedDestination,
    onDestinationSelect
}) {
    return (
        <div className="lg:col-span-1">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Popular Destinations
            </h2>
            <div className="space-y-3">
                {destinations.length > 0 ? (
                    destinations.map((dest) => (
                        <DestinationCard
                            key={dest.id}
                            destination={dest}
                            isSelected={selectedDestination?.id === dest.id}
                            onClick={onDestinationSelect}
                        />
                    ))
                ) : (
                    <p className="text-gray-500 text-center py-8">
                        No destinations found
                    </p>
                )}
            </div>
        </div>
    );
}