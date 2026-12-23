import { ChevronDown, Folder, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";

export default function DropDown({ dropDownList }: { dropDownList: string[] }) {
  const [showList, setShowList] = useState<boolean>(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropDownDivRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState<string>("");
  const [currentSelected, setCurrentSelected] = useState("");
  function handleListItemClick(item: string) {
    if (item === currentSelected) {
      setQuery("");
      return setCurrentSelected("");
    }
    setCurrentSelected(item);
    setQuery("");
  }
  function handleListFocus(event: KeyboardEvent<HTMLLIElement>, item: string) {
    if (event.key !== "Enter") return;
    handleListItemClick(item);
    setShowList(false);
  }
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
            <X
              onClick={(e) => {
                setCurrentSelected("");
                setQuery("");
                e.stopPropagation();
              }}
            />
          )}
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
            <ul className="flex flex-col gap-2 overflow-auto max-h-35 z-10">
              <AnimatePresence>
                {dropDownList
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
                        onClick={() => {
                          handleListItemClick(item);
                        }}
                        onKeyDown={(event) => {
                          handleListFocus(event, item);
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
        )}
      </AnimatePresence>
    </div>
  );
}
