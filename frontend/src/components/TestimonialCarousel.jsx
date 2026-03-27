import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const sample = [
  { name: "Aarav", review: "Great treatment and hygiene.", rating: 5 },
  { name: "Priya", review: "Friendly doctors and painless RCT.", rating: 5 },
  { name: "Neha", review: "Modern clinic and fast appointment.", rating: 4 }
];

export default function TestimonialCarousel() {
  return (
    <Swiper spaceBetween={16} slidesPerView={1} breakpoints={{ 768: { slidesPerView: 2 } }}>
      {sample.map((item) => (
        <SwiperSlide key={item.name}>
          <div className="rounded-2xl bg-white p-5 shadow">
            <p className="text-yellow-500">{"★".repeat(item.rating)}</p>
            <p className="mt-2 text-sm">{item.review}</p>
            <p className="mt-3 font-semibold">{item.name}</p>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
