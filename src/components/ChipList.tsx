import { motion } from "motion/react";
import { useState, type ReactElement, type KeyboardEvent } from "react";

function Chips({ chipsList }: { chipsList: string[] }): ReactElement {
  const [currentChip, setCurrentChip] = useState<string>(chipsList[0]);
  function handleClick(chipClicked: string) {
    setCurrentChip(chipClicked);
  }
  function handleFocus(event: KeyboardEvent, chipFocused: string) {
    if (event.key !== "Enter") return;
    handleClick(chipFocused);
  }

  return (
    <div className="flex gap-5 overflow-auto py-5">
      {chipsList.map((item: string): ReactElement => {
        return (
          <motion.span
            key={item}
            className={` rounded-lg py-1 px-2 outline-0 ${item === currentChip ? "bg-primary shadow-primary-shadow" : "bg-fg-mid border-primary-glow border"} cursor-pointer select-none `}
            onClick={() => {
              handleClick(item);
            }}
            animate={item === currentChip ? { y: 3 } : { scale: 1, y: 0 }}
            whileHover={item !== currentChip ? { scale: 1.2 } : { scale: 1 }}
            whileFocus={item !== currentChip ? { scale: 1.2 } : { scale: 1 }}
            transition={{ type: "spring", duration: 0.4, bounce: 0.5 }}
            tabIndex={item !== currentChip ? 0 : -1}
            onKeyDown={(event) => {
              handleFocus(event, item);
            }}
          >
            {item}
          </motion.span>
        );
      })}
    </div>
  );
}
export default Chips;
