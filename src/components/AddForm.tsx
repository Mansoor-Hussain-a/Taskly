import prioritiesList from "../data/priorities";
import Chips from "./ChipList";
import { motion } from "motion/react";
import DropDown from "./DropDown";
import categoriesList from "../data/categories";
import AddFormButtons from "./smallComponents/AddFormButtons";

export default function AddForm() {
  return (
    <form className="text-white flex gap-5 flex-col">
      <div className="flex flex-col gap-1 border-primary border-b pb-3 px-1  ">
        <h1 className="text-white text-3xl font-extrabold text-(length:--menu-heading-size)">
          Create New Task
        </h1>
        <p className="text-text-subtle text-(length:--menu-subtitle-size) whitespace-nowrap">
          Add a task to keep track of your work
        </p>
      </div>
      <div className="flex flex-col gap-2 px-1 ">
        <label htmlFor="addTitle" className="text-xl">
          Task Title
        </label>

        <motion.input
          type="text"
          id="addTitle"
          placeholder="Enter task title"
          className="p-3 bg-fg-mid  rounded-xl  outline-0 border border-primary-glow"
        />
      </div>
      <div className="flex flex-col gap-2 px-1 ">
        <label className="text-xl">Priority</label>
        <Chips chipsList={prioritiesList} />
      </div>
      <div className="flex flex-col gap-2 px-1">
        <label className="text-xl">Category</label>
        <DropDown dropDownData={categoriesList} />
      </div>
      <div className="flex flex-col gap-2 px-1"></div>
      <AddFormButtons />
    </form>
  );
}
