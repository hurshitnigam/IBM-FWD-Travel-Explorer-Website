export default function PhotoCard({ image, destinationName }) {
    return (
        <div className="aspect-square rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow cursor-pointer group">
            <img
                src={image.urls?.small || image.urls?.regular}
                alt={image.alt_description || destinationName}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-300"
                loading="lazy"
            />
        </div>
    );
}