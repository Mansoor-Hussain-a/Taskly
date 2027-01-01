import Button from "./Button";

export default function AddFormButtons() {
  return (
    <div className="flex gap-5 justify-end ">
      <Button
        bg="bg-bg-btn"
        color="text-white"
        content="Cancel"
        clickFunction={() => {}}
      />
      <Button
        bg="bg-bg-btn"
        clickFunction={() => {}}
        color="text-white"
        content="Add"
      />
    </div>
  );
}
