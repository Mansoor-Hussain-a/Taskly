export default function AddForm() {
  return (
    <form className="text-white flex gap-5 flex-col">
      <div className="flex flex-col gap-1 border-text-disabled border-b pb-3 px-1">
        <h1 className="text-white text-3xl font-extrabold ">Create New Task</h1>
        <p className="text-text-subtle">
          Add a task to keep track of your work
        </p>
      </div>
      <div className="flex flex-col gap-2 px-1 ">
        <label htmlFor="addTitle" className="text-xl">
          Task Title
        </label>
        <input
          type="text"
          id="addTitle"
          placeholder="Enter task title"
          className="p-3 bg-fg-mid  rounded-xl  outline-offset-0 "
        />
      </div>
      <div>
        <label className="text-xl">Priority</label>
      </div>
    </form>
  );
}
