export const SellerCard = ({ seller }) => (
  <div className="border-2 rounded p-3 bg-white">
    <h2 className="text-lg font-semibold mb-2">Продавец</h2>
    <div>
      <b>Имя:</b> {seller?.name}
    </div>
    <div>
      <b>Рейтинг:</b> {seller?.rating}
    </div>
    <div>
      <b>Объявлений:</b> {seller?.totalAds}
    </div>
    <div>
      <b>На сайте с:</b>{" "}
      {seller?.registeredAt &&
        new Date(seller.registeredAt).toLocaleDateString()}
    </div>
  </div>
);
