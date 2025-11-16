import { Alert, Button } from "@mui/material";

export const ErrorPage = ({ message, onRetry }) => (
  <div className="min-h-[40vh] flex items-center justify-center">
    <div className="max-w-[600px] w-full px-4">
      <Alert severity="error" variant="outlined" className="mb-4">
        {message || "Что-то пошло не так. Попробуйте позже."}
      </Alert>
      {onRetry && (
        <Button variant="outlined" onClick={onRetry}>
          Повторить запрос
        </Button>
      )}
    </div>
  </div>
);
