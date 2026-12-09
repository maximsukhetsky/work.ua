import type { FC } from "react";
import { useState } from "react";
import classNames from "classnames/bind";
import styles from "./CompanyLogo.module.scss";

const cn = classNames.bind(styles);

// Must match the length of $logo-colors in tokens
const LOGO_COLORS_COUNT = 6;

interface CompanyLogoProps {
  name: string;
  logo: string | null;
  isMuted?: boolean;
  className?: string;
}

const getColorIndex = (name: string) => name.length % LOGO_COLORS_COUNT;

export const CompanyLogo: FC<CompanyLogoProps> = ({ name, logo, isMuted = false, className }) => {
  const [failedLogo, setFailedLogo] = useState<string | null>(null);

  const rootClassName = cn("company-logo", { "company-logo--muted": isMuted }, className);

  if (logo && logo !== failedLogo) {
    const handleImageError = () => {
      setFailedLogo(logo);
    };

    return (
      <img
        className={rootClassName}
        src={logo}
        alt={`Логотип ${name}`}
        onError={handleImageError}
      />
    );
  }

  return (
    <div
      className={cn(rootClassName, `company-logo--color-${String(getColorIndex(name))}`)}
      aria-hidden="true"
    >
      {name.trim().charAt(0).toUpperCase()}
    </div>
  );
};
