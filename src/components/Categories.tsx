import { useState, type ReactElement } from "react";

function Categories(): ReactElement {
  const categoriesList: string[] = ["All", "Work", "Personal", "Health"];
  const [currentCategory, setCurrentCategory] = useState<string>("All");
  function handleCategories(categoryClicked: string) {
    setCurrentCategory(categoryClicked);
  }

  return (
    <div className="flex gap-5">
      {categoriesList.map((item: string): ReactElement => {
        return (
          <span
            key={item}
            className={` rounded-lg py-1 px-2 ${item === currentCategory ? "bg-primary shadow-primary-shadow" : "bg-bg-mid border-primary-glow border"} cursor-pointer select-none`}
            onClick={() => {
              handleCategories(item);
            }}
          >
            {item}
          </span>
        );
      })}
    </div>
  );
}
export default Categories;
