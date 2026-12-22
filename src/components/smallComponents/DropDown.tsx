import { ChevronDown, Folder } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

export default function DropDown({ dropDownList }: { dropDownList: string[] }) {
  const [showList, setShowList] = useState<boolean>(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropDownDivRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState<string>("");

  useEffect(() => {
    function handleOutClick(event: MouseEvent) {
      if (!(event.target instanceof Node)) return;
      if (!dropDownDivRef.current?.contains(event.target)) {
        setShowList(false);
      }
    }
    window.addEventListener("click", handleOutClick);
    return () => {
      window.removeEventListener("click", handleOutClick);
    };
  }, []);
  return (
    <div
      className="flex flex-col relative cursor-pointer "
      onClick={(event) => {
        if (event.target === inputRef.current && showList) {
          return;
        }
        setShowList((prev) => !prev);
      }}
    >
      <div
        className="flex  items-center w-full p-3   gap-2 shadow-light-shadow rounded-xl bg-fg-mid"
        ref={dropDownDivRef}
      >
        <Folder />
        <input
          type="text"
          className="flex-1 rounded-lg   outline-0 "
          placeholder="Enter your category"
          ref={inputRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
          }}
        />
        <motion.div
          animate={showList ? { rotate: 180 } : { rotate: 0 }}
          transition={{ type: "spring", duration: 0.5, bounce: 0.4 }}
        >
          <ChevronDown />
        </motion.div>
      </div>
      <AnimatePresence>
        {showList && (
          <motion.div
            className="p-3 absolute top-15 bg-fg-mid w-full rounded-xl "
            initial={{ scale: 0, y: -100 }}
            animate={{ opacity: 1, scale: 1, y: 10 }}
            exit={{ scale: 0, y: -100 }}
            transition={{ type: "spring", duration: 0.5 }}
          >
            <ul className="flex flex-col gap-2">
              {dropDownList
                .filter((item) => {
                  return item.toLowerCase().includes(query.toLowerCase());
                })
                .map((item) => {
                  return <li key={item}>{item}</li>;
                })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
