import type { FC, ReactNode, RefObject } from "react";
import classNames from "classnames/bind";
import { CSSTransition } from "react-transition-group";
import styles from "./Transition.module.scss";

const cn = classNames.bind(styles);

// Matches $transition in styles/tokens/_variables.scss: children unmount after the exit animation
const TRANSITION_MS = 200;

interface TransitionProps {
  isOpen: boolean;
  nodeRef: RefObject<HTMLElement | null>;
  children: ReactNode;
}

export const Transition: FC<TransitionProps> = ({ isOpen, nodeRef, children }) => {
  return (
    <CSSTransition
      nodeRef={nodeRef}
      in={isOpen}
      timeout={TRANSITION_MS}
      classNames={{
        enter: cn("enter"),
        enterActive: cn("enter-active"),
        exit: cn("exit"),
        exitActive: cn("exit-active"),
      }}
      unmountOnExit
    >
      {children}
    </CSSTransition>
  );
};
