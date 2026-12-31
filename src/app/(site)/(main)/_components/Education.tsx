import { Container, Title } from "@/components/common";

import { EDUCATION } from "@/constant";
import { EducationCard } from "@/components/cards";
import TracingBeam from "@/components/misc/TracingBeam";

const Education = () => {
  return (
    <Container id="education">
      <Title heading="Education" />
      <TracingBeam className="space-y-6">
        {EDUCATION.map((item) => (
          <EducationCard key={item.id} item={item} />
        ))}
      </TracingBeam>
    </Container>
  );
};

export default Education;
