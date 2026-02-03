import axios from "axios";
import { useEffect, useState } from "react";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";

const CarouselPages = () => {
    const [carousels, setCarousels] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchCarousel = async () => {
            try {
                const { data } = await axios.get(
                    "http://localhost:5000/api/carousel"
                );

                setCarousels(
                    data
                        .filter((item) => item.isActive)
                        .sort((a, b) => a.order - b.order)
                );
            } catch (err) {
                setError("Failed to load carousel");
            } finally {
                setLoading(false);
            }
        };

        fetchCarousel();
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                Loading...
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex justify-center items-center h-64 text-red-500">
                {error}
            </div>
        );
    }

    return (
        <div className="w-full z-20 bg-gray-50 py-6">
            <div className="max-w-7xl z-20 mx-auto ">
               

                <Swiper
                    modules={[Autoplay, Pagination]}
                    autoplay={{ delay: 3000 }}
                    pagination={{ clickable: true }}
                    loop
                    spaceBetween={20}
                    slidesPerView={1}
                    breakpoints={{
                        640: { slidesPerView: 1 },
                        768: { slidesPerView: 1 },
                        1024: { slidesPerView: 1 },
                    }}
                >
                    {carousels.map((item) => (
                        <SwiperSlide key={item._id}>
                            <div className="h-[150px] sm:h-[200px] md:h-[250px] lg:h-[300px] xl:h-[330px]   bgimg rounded-xl overflow-hidden shadow-md">
                                <img
                                    src={item.image.url}
                                    alt={item.title}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    );
};

export default CarouselPages;
