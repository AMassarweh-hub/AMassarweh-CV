import { Composition } from "remotion";
import { CVIntro } from "./CVIntro";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="CVIntro"
    component={CVIntro}
    durationInFrames={150}
    fps={30}
    width={1920}
    height={1080}
    defaultProps={{
      name: "Ala'a Z. Massarweh",
      sections: [
        "Professional Profile",
        "Education",
        "Professional Experience",
        "Research & Publications",
      ],
    }}
  />
);
