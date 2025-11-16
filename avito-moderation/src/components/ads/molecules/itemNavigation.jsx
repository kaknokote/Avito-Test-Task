export const ItemNavigation = ({
  onPrev,
  onNext,
  isPrevDisabled,
  isNextDisabled,
}) => (
  <div className="flex justify-between mt-2">
    <button
      onClick={onPrev}
      disabled={isPrevDisabled}
      className="font-bold bg-gray-100 border-2 rounded-[10px] w-[120px] h-[35px] cursor-pointer disabled:opacity-30 disabled:cursor-default"
    >
      Предыдущее
    </button>
    <button
      onClick={onNext}
      disabled={isNextDisabled}
      className="font-bold bg-gray-100 border-2 rounded-[10px] w-[120px] h-[35px] cursor-pointer disabled:opacity-30 disabled:cursor-default"
    >
      Следующее
    </button>
  </div>
);
