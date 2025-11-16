import { useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "react-query";

import { ItemGallery } from "../molecules/itemGallery";
import { SellerCard } from "../molecules/sellerCard";
import { ModerationHistory } from "../molecules/moderationHistory";
import { ModeratorActions } from "../molecules/moderatorActions";
import { ItemNavigation } from "../molecules/itemNavigation";
import { Loader } from "../../common/loader";
import { ErrorPage } from "../../common/errorPage";

const fetchAdById = async (id) => {
  const res = await fetch(`http://localhost:3001/api/v1/ads/${id}`);
  if (!res.ok) throw new Error("Ошибка загрузки объявления");
  return res.json();
};

export const ItemView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const queryClient = useQueryClient();

  const [openedImage, setOpenedImage] = useState(null);
  const [reason, setReason] = useState("");
  const [comment, setComment] = useState("");
  const [formError, setFormError] = useState("");

  const { adsIds = [] } = location.state || {};
  const numericId = Number(id);
  const currentIndex =
    adsIds && adsIds.length > 0 ? adsIds.indexOf(numericId) : -1;

  const isPrevDisabled = currentIndex <= 0;
  const isNextDisabled =
    currentIndex === -1 || currentIndex >= adsIds.length - 1;

  const {
    data: ad,
    isLoading,
    isError,
  } = useQuery(["ad", id], () => fetchAdById(id), { enabled: !!id });

  const approveMutation = useMutation(
    async () => {
      const res = await fetch(
        `http://localhost:3001/api/v1/ads/${id}/approve`,
        { method: "POST" }
      );
      if (!res.ok) throw new Error("Ошибка при одобрении");
      return res.json();
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries(["ad", id]);
        setFormError("");
      },
      onError: () => setFormError("Не удалось одобрить объявление"),
    }
  );

  const rejectMutation = useMutation(
    async ({ reason, comment }) => {
      const res = await fetch(`http://localhost:3001/api/v1/ads/${id}/reject`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reason, comment }),
      });
      if (!res.ok) throw new Error("Ошибка при отклонении");
      return res.json();
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries(["ad", id]);
        setFormError("");
      },
      onError: () => setFormError("Не удалось отклонить объявление"),
    }
  );

  const requestChangesMutation = useMutation(
    async ({ reason, comment }) => {
      const res = await fetch(
        `http://localhost:3001/api/v1/ads/${id}/request-changes`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ reason, comment }),
        }
      );
      if (!res.ok) throw new Error("Ошибка при запросе доработки");
      return res.json();
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries(["ad", id]);
        setFormError("");
      },
      onError: () => setFormError("Не удалось вернуть на доработку"),
    }
  );

  if (isLoading) return <Loader />;
  if (isError || !ad)
    return <ErrorPage message="Не удалось загрузить объявление" />;

  const handleBack = () => navigate(-1);

  const handlePrev = () => {
    if (isPrevDisabled) return;
    const prevId = adsIds[currentIndex - 1];
    navigate(`/item/${prevId}`, {
      state: { adsIds, currentId: prevId },
      replace: true,
    });
  };

  const handleNext = () => {
    if (isNextDisabled) return;
    const nextId = adsIds[currentIndex + 1];
    navigate(`/item/${nextId}`, {
      state: { adsIds, currentId: nextId },
      replace: true,
    });
  };

  const handleImageClick = (src) => setOpenedImage(src);
  const handleImageClose = () => setOpenedImage(null);

  const quickReasons = [
    "Запрещенный товар",
    "Неверная категория",
    "Некорректное описание",
    "Проблемы с фото",
    "Подозрение на мошенничество",
    "Другое",
  ];

  const handleReject = () => {
    if (!reason.trim()) {
      setFormError("Укажите причину отклонения");
      return;
    }
    rejectMutation.mutate({ reason: reason.trim(), comment: comment.trim() });
  };

  const handleRequestChanges = () => {
    if (!reason.trim()) {
      setFormError("Укажите причину возврата на доработку");
      return;
    }
    requestChangesMutation.mutate({
      reason: reason.trim(),
      comment: comment.trim(),
    });
  };

  const isBusy =
    approveMutation.isLoading ||
    rejectMutation.isLoading ||
    requestChangesMutation.isLoading;

  return (
    <div className="w-[1200px] mx-auto mt-4 relative">
      <button
        onClick={handleBack}
        className="ml-4 mb-4 font-bold bg-gray-100 border-2 rounded-[10px] w-[150px] h-[35px] cursor-pointer"
      >
        Назад к списку
      </button>

      <h1 className="text-3xl font-bold mb-4">{ad.title}</h1>

      <div className="flex gap-8 items-start">
        <div className="flex-1">
          <ItemGallery
            images={ad.images}
            title={ad.title}
            price={ad.price}
            onImageClick={handleImageClick}
          />

          <h2 className="text-xl font-semibold mb-2">Описание</h2>
          <p className="mb-4">{ad.description}</p>

          <h2 className="text-xl font-semibold mb-2">Характеристики</h2>
          <table className="w-full border text-sm">
            <tbody>
              {ad.characteristics &&
                Object.entries(ad.characteristics).map(([key, value]) => (
                  <tr key={key}>
                    <td className="border px-2 py-1 font-medium w-1/3">
                      {key}
                    </td>
                    <td className="border px-2 py-1">{value}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

        <div className="w-[360px] flex flex-col gap-4">
          <SellerCard seller={ad.seller} />

          <ModerationHistory history={ad.moderationHistory} />

          <ModeratorActions
            quickReasons={quickReasons}
            reason={reason}
            onReasonChange={setReason}
            comment={comment}
            onCommentChange={setComment}
            formError={formError}
            isBusy={isBusy}
            onApprove={() => approveMutation.mutate()}
            onReject={handleReject}
            onRequestChanges={handleRequestChanges}
          />

          <ItemNavigation
            onPrev={handlePrev}
            onNext={handleNext}
            isPrevDisabled={isPrevDisabled}
            isNextDisabled={isNextDisabled}
          />
        </div>
      </div>

      {openedImage && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
          onClick={handleImageClose}
        >
          <img
            src={openedImage}
            alt={ad.title}
            className="max-w-[90vw] max-h-[90vh] object-contain rounded shadow-lg"
          />
        </div>
      )}
    </div>
  );
};
