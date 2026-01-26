import type { IItem } from "../types/item-interface";

interface IProps {
  items: IItem[];
}

function Stats({ items }: IProps) {
  if (!items.length) {
    return (
      <footer className="stats">
        <em>Start adding some items to your packing list 🚀</em>
      </footer>
    );
  }

  const numItems = items.length;
  const numPacked = items.filter((item) => item.packed).length;
  const percentage = Math.round((numPacked / numItems) * 100);

  return (
    <footer className="stats">
      <em>
        {percentage === 100
          ? "You got everything! Ready to go 🛫"
          : `🧳 You have ${numItems} items on your list, and you already packed 
        ${numPacked} items (${percentage}%)`}
      </em>
    </footer>
  );
}

export { Stats };
