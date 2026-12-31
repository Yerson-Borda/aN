import { Activity, Heart, MapPin, Music, UserRound } from "lucide-react";
import { SiAndroidstudio } from "react-icons/si";

import { Container, Title } from "@/components/common";
import { HighlightedText } from "@/components/misc";
import BentoCard from "@/components/about/BentoCard";
import Globe from "@/components/about/Globe";
import ActivityHeatmap from "@/components/about/ActivityHeatmap";
import YandexTrack from "@/components/about/YandexTrack";
import { ABOUT_CARDS, PERSONAL_INFO } from "@/constant";

const About = () => {
  const { journey, favoriteTrack, favoriteTool, githubUsername } = ABOUT_CARDS;

  return (
    <Container id="about">
      <Title heading="About" />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <BentoCard
          icon={<UserRound className="size-4" />}
          title="In short"
        >
          <p className="text-sm leading-relaxed text-muted-foreground md:my-auto md:text-base md:leading-7">
            <HighlightedText
              text={PERSONAL_INFO.summary.text}
              highlights={PERSONAL_INFO.summary.highlights}
            />
          </p>
        </BentoCard>

        <div className="flex min-w-0 flex-col gap-4 md:col-span-2">
          <BentoCard icon={<MapPin className="size-4" />} title="Where I am">
            <div className="flex items-center gap-4">
              <div className="w-1/2 max-w-48 shrink-0">
                <Globe from={journey.from} to={journey.to} />
              </div>
              <dl className="flex min-w-0 flex-col gap-4 text-sm">
                <div>
                  <dt className="font-mono text-xs text-muted-foreground">
                    From
                  </dt>
                  <dd>{journey.from.label}</dd>
                </div>
                <div>
                  <dt className="font-mono text-xs text-muted-foreground">
                    Now in
                  </dt>
                  <dd>{journey.to.label}</dd>
                </div>
              </dl>
            </div>
          </BentoCard>

          <BentoCard
            icon={<Activity className="size-4" />}
            title="Activity"
            className="flex-1"
          >
            <ActivityHeatmap username={githubUsername} />
          </BentoCard>
        </div>

        <BentoCard
          icon={<Music className="size-4" />}
          title="Favorite Track"
          className="md:col-span-2"
        >
          <YandexTrack url={favoriteTrack.url} />
        </BentoCard>

        <BentoCard icon={<Heart className="size-4" />} title="Fav Tool">
          <div className="flex flex-1 flex-col items-center justify-center gap-3">
            <SiAndroidstudio className="size-14 shrink-0 text-foreground" />
            <span className="text-base text-muted-foreground">
              {favoriteTool}
            </span>
          </div>
        </BentoCard>
      </div>
    </Container>
  );
};

export default About;
