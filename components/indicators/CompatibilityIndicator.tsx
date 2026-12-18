import Link from "next/link";

import SparkleIcon from "@/components/icons/SparkleIcon";
import ProgressBar from "@/components/indicators/ProgressBar";

type CompatibilityIndicatorProps = {
  value?: number;
  size?: "small" | "medium";
  className?: string;
};

const QUESTIONNAIRE_HREF = "/";

const CompatibilityIndicator = ({
  value,
  size = "medium",
  className,
}: CompatibilityIndicatorProps) => {
  const hasCompatibility = value !== undefined;

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.stopPropagation();
  };

  return (
    <div
      className={`flex items-center text-compatibility gap-2  ${className ?? ""}`}
    >
      <SparkleIcon className={"w-6 sm:w-7 mb-0.5 -mr-1"} strokeWidth={1} />

      {hasCompatibility ? (
        <>
          <span className="shrink-0 text-nowrap text-[12px] sm:text-sm">
            Compatible à{" "}
            <strong className="text-[14px] sm:text-base font-semibold">
              {value}%
            </strong>
          </span>

          <div className="min-w-0 flex-1">
            <ProgressBar value={value} size={size} color="compatibility" />
          </div>
        </>
      ) : size === "medium" ? (
        <span className="text-nowrap text-[12px] sm:text-sm">
          Faites le{" "}
          <Link
            href={QUESTIONNAIRE_HREF}
            onClick={handleLinkClick}
            className="font-bold hover:underline"
          >
            questionnaire
          </Link>{" "}
          et découvrez vos matchs !
        </span>
      ) : (
        <Link
          href={QUESTIONNAIRE_HREF}
          onClick={handleLinkClick}
          className="text-nowrap text-[12px] sm:text-sm font-semibold hover:underline"
        >
          Découvrez votre compatibilité
        </Link>
      )}
    </div>
  );
};

export default CompatibilityIndicator;
