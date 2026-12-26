import { ChevronDown, Folder, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import useOutClick from "../hooks/useOutClick";
import handleKeyDown from "../../functions/handleKeyDown";

import DropDownList from "./DropDownList";

export default function DropDown({ dropDownData }: { dropDownData: string[] }) {
  const [showList, setShowList] = useState<boolean>(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropDownDivRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState<string>("");
  const [currentSelected, setCurrentSelected] = useState("");

  useOutClick({ elementRef: dropDownDivRef, setShowList: setShowList });
  return (
    <div
      className="flex flex-col relative cursor-pointer "
      onClick={(event) => {
        if (event.target === inputRef.current && showList) {
          return;
        }

        setShowList((prev) => !prev);
      }}
      ref={dropDownDivRef}
    >
      <div className="flex  items-center w-full p-3   gap-2 shadow-light-shadow rounded-xl bg-fg-mid">
        <Folder />
        <input
          type="text"
          className="flex-1 rounded-lg   outline-0 "
          placeholder="Enter your category"
          ref={inputRef}
          value={currentSelected ? currentSelected : query}
          onChange={(e) => {
            setCurrentSelected("");
            setQuery(e.target.value);
            if (showList) return;
            setShowList(true);
          }}
        />

        <motion.div
          animate={showList ? { rotate: 180 } : { rotate: 0 }}
          transition={{ type: "spring", duration: 0.5, bounce: 0.4 }}
        >
          {!currentSelected || showList ? (
            <ChevronDown />
          ) : (
            <motion.button
              onClick={(e) => {
                setCurrentSelected("");
                setQuery("");
                e.stopPropagation();
              }}
              className="outline-0 rounded-full"
              whileFocus={{
                scale: 1.1,
                padding: "3px",
                backgroundColor: "var(--color-primary-glow)",
              }}
              transition={{ type: "spring", duration: 0.3 }}
            >
              <X />
            </motion.button>
          )}
        </motion.div>
      </div>
      <AnimatePresence>
        {showList && (
          <DropDownList
            currentSelected={currentSelected}
            setCurrentSelected={setCurrentSelected}
            dropDownData={dropDownData}
            query={query}
            setQuery={setQuery}
            setShowList={setShowList}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
