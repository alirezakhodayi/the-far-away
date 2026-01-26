import type { IItem } from "../types/item-interface";
import { Item } from "./Item";

interface IProps {
  items: IItem[];
  onToggleItem: (id: number) => void;
  onDeleteItem: (id: number) => void;
}

function PackingList({ items, onToggleItem, onDeleteItem }: IProps) {
  return (
    <div className="list">
      <ul>
        {items.map((item) => (
          <Item
            key={item.id}
            item={item}
            onToggleItem={onToggleItem}
            onDeleteItem={onDeleteItem}
          />
        ))}
      </ul>
    </div>
  );
}
export { PackingList };
