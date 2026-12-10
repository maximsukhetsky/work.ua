import type { FC } from "react";
import { useRef, useState } from "react";
import { Button } from "@components/UI/Button/Button";
import { angleDownSVG } from "@constants/icons";
import { useClickOutside } from "@hooks/useClickOutside";
import type { SelectOption } from "@models/common";
import classNames from "classnames/bind";
import { Dropdown } from "./Dropdown/Dropdown";
import styles from "./Select.module.scss";

const cn = classNames.bind(styles);

interface SelectProps {
  options: readonly SelectOption[];
  value: string;
  onChange: (value: string) => void;
  id?: string;
  className?: string;
  "aria-label"?: string;
}

export const Select: FC<SelectProps> = ({
  options,
  value,
  onChange,
  id,
  className,
  "aria-label": ariaLabel,
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  const selectedLabel = options.find((option) => option.value === value)?.label ?? "";

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleTriggerClick = () => {
    setIsOpen((prevIsOpen) => !prevIsOpen);
  };

  const handleSelect = (optionValue: string) => {
    onChange(optionValue);
    handleClose();
    triggerRef.current?.focus();
  };

  useClickOutside(rootRef, handleClose, isOpen);

  return (
    <div ref={rootRef} className={cn("select", { "select--open": isOpen }, className)}>
      <Button
        id={id}
        ref={triggerRef}
        className={cn("trigger")}
        aria-label={ariaLabel}
        aria-expanded={isOpen}
        onClick={handleTriggerClick}
      >
        <span className={cn("value")}>{selectedLabel}</span>
        {angleDownSVG}
      </Button>
      <Dropdown options={options} value={value} isOpen={isOpen} onSelect={handleSelect} />
    </div>
  );
};
