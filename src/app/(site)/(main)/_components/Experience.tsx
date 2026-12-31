import { Container, Title } from "@/components/common";

import { EXPERIENCE } from "@/constant";
import { ExperienceCard } from "@/components/cards";
import TracingBeam from "@/components/misc/TracingBeam";

const Experience = () => {
  return (
    <Container id="experience">
      <Title heading="Experience" />
      <TracingBeam className="space-y-6">
        {EXPERIENCE.map((item, index) => (
          <ExperienceCard
            key={`exp-${item.id}`}
            item={item}
            defaultOpen={index === 0}
          />
        ))}
      </TracingBeam>
    </Container>
  );
};

export default Experience;
