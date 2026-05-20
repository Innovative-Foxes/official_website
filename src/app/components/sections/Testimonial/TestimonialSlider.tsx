"use client";
import { useRef, useState } from "react";
import { Box, IconButton } from "@chakra-ui/react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import type { Swiper as SwiperClass } from "swiper";

import TestimonialCard from "./TestimonialCard";

import "swiper/css";
import "swiper/css/pagination";
import "./TestimonialSlider.css";

interface TestimonialItem {
  id: number;
  quote: string;
  author: string;
  company: string;
  companyLink?: string;
}

interface TestimonialSliderProps {
  testimonials: TestimonialItem[];
}

const NavArrow = ({
  direction,
  isHidden,
  onClick,
}: {
  direction: "prev" | "next";
  isHidden: boolean;
  onClick: () => void;
}) => {
  const isPrev = direction === "prev";
  return (
    <IconButton
      _hover={{ transform: "translateY(-50%) scale(1.05)" }}
      aria-hidden={isHidden || undefined}
      aria-label={isPrev ? "Previous testimonial" : "Next testimonial"}
      bg="white"
      borderRadius="full"
      boxShadow="0 6px 16px rgba(0, 0, 0, 0.08), 0 2px 6px rgba(0, 0, 0, 0.06)"
      color="orangeCustom"
      display={{ base: "none", md: "inline-flex" }}
      h="44px"
      minW="44px"
      onClick={onClick}
      opacity={isHidden ? 0 : 1}
      pointerEvents={isHidden ? "none" : "auto"}
      position="absolute"
      tabIndex={isHidden ? -1 : 0}
      top="50%"
      transform="translateY(-50%)"
      transition="opacity 0.2s ease, transform 0.2s ease"
      w="44px"
      zIndex={2}
      {...(isPrev ? { left: "10px" } : { right: "10px" })}
    >
      {isPrev ? <FaChevronLeft /> : <FaChevronRight />}
    </IconButton>
  );
};

const TestimonialSlider = ({ testimonials }: TestimonialSliderProps) => {
  const swiperRef = useRef<SwiperClass | null>(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const syncNavState = (swiper: SwiperClass) => {
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  };

  return (
    <Box position="relative" px={{ base: 0, md: "64px" }}>
      <NavArrow
        direction="prev"
        isHidden={isBeginning}
        onClick={() => swiperRef.current?.slidePrev()}
      />
      <Swiper
        breakpoints={{
          0: { slidesPerView: 1, spaceBetween: 16 },
          768: { slidesPerView: 2, spaceBetween: 24 },
        }}
        className="testimonialSlider"
        modules={[Pagination]}
        onBreakpoint={syncNavState}
        onSlideChange={syncNavState}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
          syncNavState(swiper);
        }}
        pagination={{ clickable: true }}
      >
        {testimonials.map((testimonial) => (
          <SwiperSlide key={testimonial.id} className="testimonialSlider-slide">
            <TestimonialCard
              author={testimonial.author}
              company={testimonial.company}
              companyLink={testimonial.companyLink}
              quote={testimonial.quote}
            />
          </SwiperSlide>
        ))}
      </Swiper>
      <NavArrow
        direction="next"
        isHidden={isEnd}
        onClick={() => swiperRef.current?.slideNext()}
      />
    </Box>
  );
};

export default TestimonialSlider;
