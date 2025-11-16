import { TextField } from "@mui/material";

export const SearchFilter = ({ search, onSearchChange }) => {
  const handleSearchChange = (e) => {
    onSearchChange(e.target.value);
  };

  return (
    <div className="flex flex-col gap-2 flex-1 max-w-[400px]">
      <b>Поиск по названию:</b>
      <TextField
        size="small"
        placeholder="Введите текст для поиска..."
        value={search}
        onChange={handleSearchChange}
        className="bg-white rounded"
      />
    </div>
  );
};
