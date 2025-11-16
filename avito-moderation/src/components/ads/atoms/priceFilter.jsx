import { Slider, TextField } from "@mui/material";

export const PriceFilter = ({
  minPrice,
  maxPrice,
  priceMaxLimit,
  onPriceChange,
}) => {
  const handleSliderChange = (_, newValue) => {
    const [newMin, newMax] = newValue;
    onPriceChange(newMin, newMax);
  };

  const handleMinInputChange = (e) => {
    const value = Number(e.target.value) || 0;
    const clamped = Math.max(0, Math.min(value, priceMaxLimit));
    onPriceChange(clamped, Math.max(maxPrice, clamped));
  };

  const handleMaxInputChange = (e) => {
    const value = Number(e.target.value) || 0;
    const clamped = Math.max(minPrice, Math.min(value, priceMaxLimit));
    onPriceChange(minPrice, clamped);
  };

  return (
    <div className="flex flex-col gap-2 mt-2">
      <b>Цена, ₽:</b>
      <div className="flex items-center gap-4">
        <TextField
          type="number"
          label="От"
          size="small"
          value={minPrice}
          onChange={handleMinInputChange}
          className="w-32 bg-white rounded"
        />
        <TextField
          type="number"
          label="До"
          size="small"
          value={maxPrice}
          onChange={handleMaxInputChange}
          className="w-32 bg-white rounded"
        />
        <div className="flex-1 px-4">
          <Slider
            value={[minPrice, maxPrice]}
            onChange={handleSliderChange}
            valueLabelDisplay="auto"
            min={0}
            max={priceMaxLimit || 0}
          />
        </div>
      </div>
    </div>
  );
};
