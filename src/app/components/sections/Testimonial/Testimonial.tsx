import { Box } from "@chakra-ui/react";
import CustomContainer from "../../ui/Container/Container";
import TestimonialSlider from "./TestimonialSlider";

const testimonials = [
  {
    id: 1,
    quote:
      "Innovative Foxes partnered with Etumos and our global telecoms client to deliver a highly flexible and on-brand Email and Landing Page Template set. Innovative Foxes designed and built a modern, proven high conversion layout to help the client maximize registrations. The team was easy to collaborate with, met every deadline, and operated independently with confidence. Innovative Foxes also provided thorough training, ensuring the client felt fully supported post-launch, all at a fair price.",
    author: "Josh",
    company: "Etumos",
    companyLink: "https://etumos.com/",
  },
  {
    id: 2,
    quote:
      "Innovative Foxes led the discovery and development of our new Marketo email and landing page templates, delivering a modern design that matched our brand guidelines perfectly. The resulting assets are modular and versatile enough to power a wide range of our marketing initiatives, featuring advanced functionality like the ability to easily reorder sections within the landing page editor. Their team was a pleasure to work with, combining technical expertise with a reliable on-time delivery.",
    author: "Kelly",
    company: "Ericsson",
    companyLink: "https://www.ericsson.com/en",
  },
  {
    id: 3,
    quote:
      "Innovative Foxes played a key role in the successful launch of our web assets, delivering high-performance, mobile-responsive Marketo landing pages and email templates. Their strong expertise, agility, and proactive approach ensured smooth execution and consistently on-time delivery. Communication was always clear and efficient, and they proved to be a highly reliable partner throughout the process. Overall, the collaboration resulted in a high level of client satisfaction, making them a trusted partner for future projects.",
    author: "Carlos Ruiz",
    company: "Kapturall",
  },
];

const Testimonial = () => {
  return (
    <Box mt={{ base: 16, md: 32 }}>
      <CustomContainer>
        <TestimonialSlider testimonials={testimonials} />
      </CustomContainer>
    </Box>
  );
};

export default Testimonial;
