import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";
import duration from "dayjs/plugin/duration";

dayjs.extend(duration);

const OffersPage = () => {
  const navigate = useNavigate();

  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [remainingTimes, setRemainingTimes] = useState({});

  const fetchOffers = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:5000/api/offer/offers/active"
      );
      setOffers(data.offers || []);
    } catch (error) {
      console.error("Error fetching offers", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!offers.length) return;

    const interval = setInterval(() => {
      const now = dayjs();
      const newTimes = {};

      offers.forEach((offer) => {
        const end = dayjs(offer.validTill);
        if (!end.isValid()) {
          newTimes[offer._id] = null;
          return;
        }

        const diff = end.diff(now);
        newTimes[offer._id] = diff > 0 ? dayjs.duration(diff) : null;
      });

      setRemainingTimes(newTimes);
    }, 1000);

    return () => clearInterval(interval);
  }, [offers]);

  useEffect(() => {
    fetchOffers();
  }, []);

  if (loading)
    return <div className="py-10 text-center">Loading offers...</div>;

  return (
    <div className="px-4 sm:px-6 lg:px-10 py-6">
      {offers.length === 0 ? (
        <p className="text-center py-10">No active offers</p>
      ) : (
        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            md:grid-cols-3
            lg:grid-cols-4
            gap-6
          "
        >
          {offers.map((offer) => {
            const remaining = remainingTimes[offer._id];

            return (
              <div
                key={offer._id}
                onClick={() =>
                  offer.category &&
                  navigate(`/offers/${offer.category.toLowerCase()}`)
                }
                className="
                  relative
                  bg-white
                  rounded-xl
                  shadow
                  transition
                  cursor-pointer
                  hover:shadow-lg
                "
              >
                {/* 🔥 Discount Badge */}
                {offer.discount && (
                  <div className="
                    absolute
                    top-3
                    left-[-22px]
                    bg-red-500
                    text-white
                    px-3
                    py-1
                    text-xs
                    font-semibold
                    rotate-[-45deg]
                    shadow
                    z-10
                  ">
                    {offer.discount}% OFF
                  </div>
                )}

                {/* 🖼 Image */}
                {offer.image?.url ? (
                  <img
                    src={offer.image.url}
                    alt={offer.title}
                    className="
                      w-full
                      h-[160px]
                      sm:h-[180px]
                      md:h-[200px]
                      object-cover
                    "
                  />
                ) : (
                  <div className="w-full h-[160px] bg-gray-200 flex items-center justify-center">
                    No Image
                  </div>
                )}

                {/* 📄 Content */}
                <div className="p-3 space-y-1 bg-amber-50/10">
                  <h3 className="font-semibold text-sm sm:text-base truncate">
                    {offer.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-500 line-clamp-2">
                    {offer.description || "Special offer available"}
                  </p>

                  {remaining ? (
                    <p className="text-xs text-green-600 font-semibold pt-1 whitespace-nowrap">
                      {`${Math.floor(remaining.asDays())}d ${remaining.hours()}h ${remaining.minutes()}m ${remaining.seconds()}s left`}
                    </p>
                  ) : (
                    <span className="text-xs text-red-600 font-semibold pt-1 block">
                      Expired
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default OffersPage;
