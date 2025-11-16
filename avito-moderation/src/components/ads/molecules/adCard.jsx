import { Link } from "react-router-dom";
import { formatDate } from "../../../utils";

export const AdCard = ({ ad, adsIds }) => (
  <div className="flex items-center border-2 rounded-[10px] py-3 px-4 mb-4 bg-white gap-5 w-[calc(50%-0.5rem)]">
    <img
      src={ad.images[0]}
      alt="Фото товара"
      className="w-14 h-14 object-cover rounded border-2 mr-2 shrink-0"
    />
    <div className="flex-1 min-w-0">
      <div className="font-medium text-base truncate">{ad.title}</div>
      <div className="text-green-800 font-semibold">
        {ad.price.toLocaleString()} ₽
      </div>
      <div>
        {ad.category} · {formatDate(ad.createdAt)}
      </div>
      <div>
        Статус:{" "}
        {ad.status === "approved"
          ? "Одобрено"
          : ad.status === "rejected"
          ? "Отклонено"
          : "На модерации"}
        {" | "}
        <span
          className={ad.priority === "urgent" ? "text-red-800" : "text-black"}
        >
          {ad.priority === "urgent" ? "Срочный" : "Обычный"}
        </span>
      </div>
    </div>
    <Link
      to={`/item/${ad.id}`}
      state={{ adsIds, currentId: ad.id }}
      className="block"
    >
      <button className="font-bold bg-green-100 border-2 rounded-[10px] w-[120px] h-[35px] cursor-pointer">
        Открыть
      </button>
    </Link>
  </div>
);
