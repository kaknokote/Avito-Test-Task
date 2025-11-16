import { Link } from "react-router-dom";

export const NotFound = () => (
  <div className="min-h-screen flex items-center justify-center bg-slate-50">
    <div className="text-center px-4">
      <div className="text-9xl font-extrabold text-slate-200">404</div>
      <h1 className="text-2xl font-bold mt-4">Страница не найдена</h1>
      <p className="text-gray-600 mt-2">
        Такой страницы нет. Проверьте адрес или вернитесь к списку объявлений.
      </p>
      <div className="mt-6 flex gap-4 justify-center">
        <Link to="/list">
          <button className="font-bold bg-green-100 border-2 rounded-[10px] w-[180px] h-10 cursor-pointer">
            К списку объявлений
          </button>
        </Link>
        <Link to="/stats">
          <button className="font-bold bg-gray-100 border-2 rounded-[10px] w-[180px] h-10 cursor-pointer">
            К статистике
          </button>
        </Link>
      </div>
    </div>
  </div>
);
