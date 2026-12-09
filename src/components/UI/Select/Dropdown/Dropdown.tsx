import type { FC, KeyboardEvent } from "react";
import { useRef } from "react";
import { Transition } from "@components/UI/Transition/Transition";
import classNames from "classnames/bind";
import styles from "./Dropdown.module.scss";

const cn = classNames.bind(styles);

export interface SelectOption {
  value: string;
  label: string;
}

interface DropdownProps {
  options: readonly SelectOption[];
  value: string;
  isOpen: boolean;
  onSelect: (value: string) => void;
}

export const Dropdown: FC<DropdownProps> = ({ options, value, isOpen, onSelect }) => {
  const nodeRef = useRef<HTMLUListElement>(null);

  const dropdownList = options.map((option) => {
    const isSelected = option.value === value;

    // Enter selects, as it activates a native button
    const handleOptionKeyDown = (event: KeyboardEvent<HTMLLIElement>) => {
      if (event.key === "Enter") {
        event.preventDefault();
        onSelect(option.value);
      }
    };

    return (
      <li
        key={option.value}
        role="option"
        tabIndex={0}
        aria-selected={isSelected}
        onClick={() => onSelect(option.value)}
        onKeyDown={(event) => handleOptionKeyDown(event)}
        className={cn("option", { "option--selected": isSelected })}
      >
        {option.label}
      </li>
    );
  });

  return (
    <Transition isOpen={isOpen} nodeRef={nodeRef}>
      <ul ref={nodeRef} role="listbox" className={cn("dropdown")}>
        {dropdownList}
      </ul>
    </Transition>
  );
};
