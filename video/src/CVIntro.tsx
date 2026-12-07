import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

type Props = { name: string; sections: string[] };

export const CVIntro: React.FC<Props> = ({ name, sections }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const title = spring({ frame, fps, config: { damping: 200 } });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0f172a",
        color: "white",
        fontFamily: "sans-serif",
        justifyContent: "center",
        padding: 160,
      }}
    >
      <h1
        style={{
          fontSize: 110,
          margin: 0,
          opacity: title,
          transform: `translateY(${(1 - title) * 40}px)`,
        }}
      >
        {name}
      </h1>
      {sections.map((s, i) => (
        <div
          key={s}
          style={{
            fontSize: 48,
            marginTop: 24,
            opacity: interpolate(frame, [30 + i * 15, 45 + i * 15], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {s}
        </div>
      ))}
    </AbsoluteFill>
  );
};
