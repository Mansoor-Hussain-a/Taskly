import { Plus } from "lucide-react";
import handleAddTodo from "../functions/handleAddTodo";
import Chips from "./ChipList";
import { useState } from "react";
import AddModal from "./AddModal";
import { AnimatePresence } from "motion/react";
import Greeting from "./smallComponents/Greeting";
import SearchList from "./smallComponents/SearchList";
import categoriesList from "../data/categories";
import handleKeyDown from "../functions/handleKeyDown";

function DashboardLeft() {
  const [showAddModal, setShowAddModal] = useState(false);

  return (
    <div className=" h-96 pt-10 text-text-main ">
      <div className="flex flex-col  gap-10 px-[10%] justify-center ">
        <Greeting />
        <SearchList />
        <Chips chipsList={categoriesList} />
        <AnimatePresence>
          {showAddModal && <AddModal setShowAddModal={setShowAddModal} />}
        </AnimatePresence>
        <div
          tabIndex={0}
          className="cursor-pointer fixed bottom-25 bg-primary rounded-full p-1 right-[15vw] lg:right-[35vw] "
          onClick={() => {
            handleAddTodo({ showModal: { showAddModal, setShowAddModal } });
          }}
          onKeyDown={(event) => {
            handleKeyDown({
              event: event,
              handleClick: () => {
                handleAddTodo({
                  showModal: {
                    setShowAddModal: setShowAddModal,
                    showAddModal: showAddModal,
                  },
                });
              },
            });
          }}
        >
          <Plus className="" size={45} />
        </div>
      </div>
    </div>
  );
}
export default DashboardLeft;
