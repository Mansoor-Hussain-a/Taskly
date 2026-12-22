import { useState, type ReactElement } from "react";

function Chips({ chipsList }: { chipsList: string[] }): ReactElement {
  const [currentChip, setCurrentChip] = useState<string>(chipsList[0]);
  function handleChips(chipClicked: string) {
    setCurrentChip(chipClicked);
  }

  return (
    <div className="flex gap-5">
      {chipsList.map((item: string): ReactElement => {
        return (
          <span
            key={item}
            className={` rounded-lg py-1 px-2 ${item === currentChip ? "bg-primary shadow-primary-shadow" : "bg-fg-mid border-primary-glow border"} cursor-pointer select-none`}
            onClick={() => {
              handleChips(item);
            }}
          >
            {item}
          </span>
        );
      })}
    </div>
  );
}
export default Chips;
