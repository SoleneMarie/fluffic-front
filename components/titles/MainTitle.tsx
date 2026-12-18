import { ReactNode } from "react";

type MainTitleProps = {
  children: ReactNode;
  subtitle?: string;
  icon?: ReactNode;
  className?: string;
};

const MainTitle = ({ children, subtitle, icon, className }: MainTitleProps) => {
  return (
    <div className={className || ""}>
      <div className="flex items-center gap-2 md:gap-3">
        <h1 className="font-sans text-secondary text-[18px] sm:text-xl md:text-2xl font-bold flex flex-col gap-1 md:gap-2 lg:block">
          {children}
        </h1>
        {icon && <span className="-mt-1">{icon}</span>}
      </div>

      {subtitle && (
        <p className="text-tertiary/80 text-xs/5 sm:text-sm/6 md:text-base/6 font-medium">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default MainTitle;
