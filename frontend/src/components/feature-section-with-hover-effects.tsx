import { cn } from "@/lib/utils";
import {
  IconBallFootball,
  IconBroadcast,
  IconMessageCircle,
  IconUsersGroup,
  IconChartBar,
  IconTrophy,
  IconHeadset,
  IconBolt,
} from "@tabler/icons-react";

export function FeaturesSectionWithHoverEffects() {
   const features = [
    {
      title: "Live Scores",
      description:
        "Stay updated with real-time match results, player stats, and highlights from all major leagues.",
      icon: <IconBallFootball />,
    },
    {
      title: "Community Posts",
      description:
        "Join the fan zone — share match reactions, memes, and opinions with football lovers worldwide.",
      icon: <IconUsersGroup />,
    },
    {
      title: "Polls & Predictions",
      description:
        "Vote for your favorite teams, predict match outcomes, and climb the leaderboard.",
      icon: <IconChartBar />,
    },
    {
      title: "Match Streams",
      description:
        "Access verified streaming links and match previews directly from trusted sources.",
      icon: <IconBroadcast />,
    },
    {
      title: "Team & Player Chats",
      description:
        "Chat in real time with fans of your favorite clubs and players in dedicated chat canals.",
      icon: <IconMessageCircle />,
    },
    {
      title: "Fantasy League",
      description:
        "Build your dream team, earn points from real matches, and compete with friends.",
      icon: <IconTrophy />,
    },
    {
      title: "24/7 Support",
      description:
        "Got an issue? Our support team and AI assistant are always ready to help.",
      icon: <IconHeadset />,
    },
    {
      title: "Fast & Reliable",
      description:
        "Lightning-fast updates so you never miss a goal, whistle, or fan reaction.",
      icon: <IconBolt />,
    },
  ];
  

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 relative z-10 py-2 max-w-7xl mx-auto">
      {features.map((feature, index) => (
        <Feature key={feature.title} {...feature} index={index} />
      ))}
    </div>
  );
}

const Feature = ({
  title,
  description,
  icon,
  index,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  index: number;
}) => {
  return (
    <div
      className={cn(
        "flex flex-col lg:border-r py-10 relative group/feature dark:border-neutral-800",
        (index === 0 || index === 4) && "lg:border-l dark:border-neutral-800",
        index < 4 && "lg:border-b dark:border-neutral-800"
      )}
    >
      {index < 4 && (
        <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-t from-neutral-100 dark:from-neutral-800 to-transparent pointer-events-none" />
      )}
      {index >= 4 && (
        <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-b from-neutral-100 dark:from-neutral-800 to-transparent pointer-events-none" />
      )}
      <div className="mb-4 relative z-10 px-10 text-neutral-600 dark:text-neutral-400">
        {icon}
      </div>
      <div className="text-lg font-bold mb-2 relative z-10 px-10">
        <div className="absolute left-0 inset-y-0 h-6 group-hover/feature:h-8 w-1 rounded-tr-full rounded-br-full bg-neutral-300 dark:bg-neutral-700 group-hover/feature:bg-green-500 transition-all duration-200 origin-center" />
        <span className="group-hover/feature:translate-x-2 transition duration-200 inline-block text-neutral-800 dark:text-neutral-100">
          {title}
        </span>
      </div>
      <p className="text-sm text-neutral-600 dark:text-neutral-300 max-w-xs relative z-10 px-10">
        {description}
      </p>
    </div>
  );
};
