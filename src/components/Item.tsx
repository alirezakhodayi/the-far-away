import type { IItem } from "../types/item-interface";

interface IProps {
  item: IItem;
  onToggleItem: (id: number) => void;
  onDeleteItem: (id: number) => void;
}

function Item({ item, onToggleItem, onDeleteItem }: IProps) {
  return (
    <li>
      <input
        type="checkbox"
        checked={item.packed}
        onChange={() => onToggleItem(item.id)}
      />
      <span style={item.packed ? { textDecoration: "line-through" } : {}}>
        {item.quantity} {item.description}
      </span>
      <button onClick={() => onDeleteItem(item.id)}>❌</button>
    </li>
  );
}

export { Item };
