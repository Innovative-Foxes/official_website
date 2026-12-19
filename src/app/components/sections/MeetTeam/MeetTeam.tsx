import {
  Box,
  Flex,
  HStack,
  Heading,
  Image,
  Text,
  VStack,
} from "@chakra-ui/react";
import CustomContainer from "../../ui/Container/Container";

const tyrell = {
  name: "Tyrell Curry",
  greeting: "Hello 👋",
  introduction:
    "I'm Tyrell Curry, Web Developer & Founder of Innovative Foxes.",
  description: [
    "My developer journey first started when a friendly customer approached me while I was bartending in my early 20's suggesting that I give coding a try. From the minute I wrote my first line of code, I completely fell in love and have pursued web development to its fullest. I've worked in SaaS companies & Marketo agencies where I've had the pleasure of working with clients such as Meta, Amazon, Twilio, and S&P Global, building cutting edge Marketo email & landing page templates.",
    "Today I bring all my experience to Innovative Foxes for you. I prioritize quality over quantity, ensuring you receive dedicated attention and top-tier Marketo solutions at a comfortable rate delivered on time.",
    "Moreover, I deeply value building long-term relationships with my clients, fostering a partnership that grows and evolves over time. I look forward to collaborating with you and I truly believe we can do some great things together!",
  ],
  image: "/images/jpg/meet-team-ty.jpg",
  languages: ["English"],
  specialties: [
    "Landing Page Development",
    "Form Styling",
    "Front-end Web Development",
    "Client Relationships",
    "End-to-end Testing",
    "Velocity Scripting",
    "Automation",
  ],
};

const MeetTeam = () => {
  return (
    <Box bg="white" id="meet-tyrell" my={{ base: 16, md: 32 }}>
      <CustomContainer>
        <VStack gap={0} mb={{ base: 6, md: 10 }}>
          <Heading
            as="h2"
            fontSize={{ base: "3xl", md: "5xl" }}
            fontWeight="bold"
            lineHeight="shorter"
            textAlign="center"
            textTransform="uppercase"
          >
            Meet{" "}
            <Text as="span" color="orangeCustom">
              Tyrell
            </Text>
          </Heading>
        </VStack>
        <Flex
          alignItems="start"
          direction={{ base: "column", lg: "row" }}
          gap={{ base: 8, lg: 16 }}
          bg="offWhite"
          borderRadius="16px"
          justifyContent="space-between"
          px={{ base: 6, md: "82px" }}
          py={{ base: 6, md: "52px" }}
        >
          {/* Left Column - Content */}
          <VStack
            alignItems="start"
            gap={4}
            maxW={{ base: "100%", lg: "700px" }}
          >
            <Text fontSize={{ base: "3xl", md: "5xl" }} fontWeight="bold">
              {tyrell.greeting}
            </Text>
            <Text fontSize={{ base: "lg", md: "xl" }} fontWeight="medium">
              {tyrell.introduction}
            </Text>
            {tyrell.description.map((paragraph, index) => (
              <Text
                key={index}
                color="gray.700"
                fontSize={{ base: "md", md: "lg" }}
                lineHeight="tall"
              >
                {paragraph}
              </Text>
            ))}
          </VStack>
          {/* Right Column - Image, Specialties, Languages */}
          <Box
            minW={{ base: "100%", lg: "fit-content" }}
            order={{ base: -1, lg: 0 }}
          >
            <VStack alignItems="start" gap={6}>
              <Image
                alt={`${tyrell.name} profile`}
                borderRadius="16px"
                maxW={{ base: "full", lg: "325px" }}
                src={tyrell.image}
                w="100%"
              />
              <VStack alignItems="start" gap={2} width="100%">
                <Text fontSize={{ base: "md", lg: "lg" }} fontWeight="bold">
                  Specialties
                </Text>
                <VStack alignItems="start" gap={3} width="100%">
                  {tyrell.specialties.map((specialty) => (
                    <HStack key={specialty} alignItems="center" gap={3}>
                      <Image
                        alt="Check mark"
                        height="18px"
                        src="/images/svgs/check-orange.svg"
                        width="18px"
                      />
                      <Text fontSize={{ base: "sm", md: "md" }}>
                        {specialty}
                      </Text>
                    </HStack>
                  ))}
                </VStack>
              </VStack>
              <VStack alignItems="start" gap={2} width="100%">
                <Text fontSize={{ base: "md", lg: "lg" }} fontWeight="bold">
                  Languages
                </Text>
                <Text fontSize={{ base: "sm", md: "md" }}>
                  {tyrell.languages.join(", ")}
                </Text>
              </VStack>
            </VStack>
          </Box>
        </Flex>
      </CustomContainer>
    </Box>
  );
};

export default MeetTeam;
