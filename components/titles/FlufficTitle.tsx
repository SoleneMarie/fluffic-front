import Link from "next/link";

import PawIcon from "../icons/PawIcon";

type FlufficTitleProps = {
  size?: "small" | "medium" | "large";
  link?: string;
};

const sizeConfig = {
  small: {
    container: "flex items-baseline",
    paw: "w-12 md:w-15",
    strokeWidth: 6,
    text: "-translate-y-1.5 md:-translate-y-2 text-3xl md:text-4xl tracking-[0.09em] [-webkit-text-stroke:1px]",
  },
  medium: {
    container: "flex items-baseline justify-center",
    paw: "w-22 md:w-30",
    strokeWidth: 4,
    text: "-translate-y-3 text-[54px] md:text-[72px]",
  },
  large: {
    container:
      "flex flex-col-reverse items-center [-webkit-text-stroke:1.5px]",
    paw: "w-36 md:w-44",
    strokeWidth: 3,
    text: "-my-8 text-[80px] md:text-[94px] tracking-[0.09em]",
  },
};

const FlufficTitle = ({ size = "small", link }: FlufficTitleProps) => {
  const config = sizeConfig[size];

  const title = (
    <div className={`${config.container} text-primary `}>
      <PawIcon strokeWidth={config.strokeWidth} className={config.paw} />

      <span className={`font-logo font-bold tracking-[0.05em] ${config.text}`}>
        Fluffic
      </span>
    </div>
  );

  if (link) {
    return <Link href={link}>{title}</Link>;
  }

  return title;
};

export default FlufficTitle;
