import { AnimatePresence, motion } from "motion/react";
import type { Dispatch, SetStateAction } from "react";
import handleKeyDown from "../../functions/handleKeyDown";
type Props = {
  dropDownData: string[];
  query: string;
  currentSelected: string;
  setQuery: Dispatch<SetStateAction<string>>;
  setShowList: Dispatch<SetStateAction<boolean>>;
  setCurrentSelected: Dispatch<SetStateAction<string>>;
};

export default function DropDownList({
  dropDownData,
  query,
  currentSelected,
  setQuery,
  setShowList,
  setCurrentSelected,
}: Props) {
  function handleListItemClick(item: string) {
    setQuery("");
    setShowList(false);
    if (item === currentSelected) {
      return setCurrentSelected("");
    }

    setCurrentSelected(item);
  }
  return (
    <motion.div
      className="p-3 absolute top-15 bg-fg-mid w-full rounded-xl z-10"
      initial={{ scale: 0, y: -100 }}
      animate={{ opacity: 1, scale: 1, y: 10 }}
      exit={{ scale: 0, y: -100 }}
      transition={{ type: "spring", duration: 0.5 }}
      onClick={(e) => e.stopPropagation()}
    >
      <ul className="flex flex-col gap-2 overflow-auto max-h-35 ">
        <AnimatePresence>
          {dropDownData
            .filter((item) => {
              return item.toLowerCase().includes(query.toLowerCase());
            })
            .map((item) => {
              return (
                <motion.li
                  key={item}
                  whileHover={{
                    padding: "8px",
                    backgroundColor: "#6366f1",
                  }}
                  whileFocus={{
                    padding: "8px",
                    backgroundColor: "#6366f1",
                  }}
                  transition={{
                    type: "spring",
                    bounce: 0.4,
                    duration: 0.3,
                  }}
                  className={`rounded-lg p-1 outline-0   ${currentSelected === item ? "bg-primary-glow" : "bg-inherit"}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleListItemClick(item);
                  }}
                  onKeyDown={(event) => {
                    handleKeyDown({
                      event: event,
                      handleClick: () => {
                        handleListItemClick(item);
                      },
                    });
                  }}
                  tabIndex={0}
                >
                  {item}
                </motion.li>
              );
            })}
        </AnimatePresence>
      </ul>
    </motion.div>
  );
}
