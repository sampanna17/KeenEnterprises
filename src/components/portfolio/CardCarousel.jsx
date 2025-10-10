import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination, Autoplay } from 'swiper/modules';
import { motion as Motion } from 'framer-motion';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import { fadeInUp } from "../../utils/helpers";
import { useScrollAnimation } from "../../hooks/useAnimations";

import a from "../../assets/pic/a.jpg";
import b from "../../assets/pic/b.jpg";
import c from "../../assets/pic/c.jpg";
import d from "../../assets/pic/d.jpg";
import e from "../../assets/pic/e.jpg";
import f from "../../assets/pic/f.jpg";
import g from "../../assets/pic/g.jpg";
import h from "../../assets/pic/h.jpg";

const CardCarousel = () => {
  const images = [a, b, c, d, e, f, g, h];
  const { ref, inView } = useScrollAnimation(0.2);

  return (
    <Motion.div
      ref={ref}
      variants={fadeInUp}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className="w-full flex justify-center items-center py-10 overflow-visible "
    >
      <Swiper
        effect="coverflow"
        grabCursor={true}
        centeredSlides={true}
        slidesPerView="auto"
        loop={true}
        coverflowEffect={{
          rotate: 0,
          stretch: 0,
          depth: 600,
          modifier: 2,
          slideShadows: true,
        }}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        modules={[EffectCoverflow, Pagination, Autoplay]}
        className="w-full max-w-[1400px] overflow-visible"
      >
        {images.map((img, idx) => (
          <SwiperSlide
            key={idx}
            className="rounded-3xl overflow-hidden shadow-xl"
            style={{
              width: '100%',
              maxWidth: '700px',
              height: 'auto',
            }}
          >
            <img
              src={img}
              alt={`Slide ${idx + 1}`}
              className="w-full h-[500px] sm:h-[400px] md:h-[450px] lg:h-[500px] object-cover rounded-3xl"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </Motion.div>
  );
};

export default CardCarousel;
