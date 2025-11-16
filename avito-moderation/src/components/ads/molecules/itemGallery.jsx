export const ItemGallery = ({ images, title, price, onImageClick }) => (
  <>
    <div className="flex gap-3 mb-3">
      {images?.map((src, idx) => (
        <img
          key={idx}
          src={src}
          alt={`${title} ${idx + 1}`}
          className="w-64 h-40 object-cover rounded border-2 cursor-pointer"
          onClick={() => onImageClick(src)}
        />
      ))}
    </div>
    <div className="text-2xl font-semibold mb-6">{price} ₽</div>
  </>
);
