type Props = {
  bg: `bg-${string}`;
  color: `text-${string}`;
  clickFunction: () => unknown;
  content: string;
};
export default function Button({ bg, color, clickFunction, content }: Props) {
  return (
    <button
      className={`${color} ${bg} py-2 px-3 rounded-md cursor-pointer`}
      onClick={() => clickFunction()}
    >
      {content}
    </button>
  );
}
