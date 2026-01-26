import { useState } from "react";
import type { IItem } from "../types/item-interface";
import { Item } from "./Item";

interface IProps {
  items: IItem[];
  onToggleItem: (id: number) => void;
  onDeleteItem: (id: number) => void;
  onClearList: () => void;
}

type SortOptions = "input" | "description" | "packed";

function PackingList({
  items,
  onToggleItem,
  onDeleteItem,
  onClearList,
}: IProps) {
  const [sortBy, setSortBy] = useState<SortOptions>("input");

  let sortedItems: IItem[] = [];

  if (sortBy === "input") sortedItems = items;

  if (sortBy === "description")
    sortedItems = items
      .slice()
      .sort((a, b) => a.description.localeCompare(b.description));

  if (sortBy === "packed")
    sortedItems = items
      .slice()
      .sort((a, b) => Number(a.packed) - Number(b.packed));

  function handleSortItems(e: React.ChangeEvent<HTMLSelectElement>) {
    setSortBy(e.target.value as SortOptions);
  }

  return (
    <div className="list">
      <ul>
        {sortedItems.map((item) => (
          <Item
            key={item.id}
            item={item}
            onToggleItem={onToggleItem}
            onDeleteItem={onDeleteItem}
          />
        ))}
      </ul>

      <div className="actions">
        <select value={sortBy} onChange={handleSortItems}>
          <option value="input">Sort by input order</option>
          <option value="description">Sort by description</option>
          <option value="packed">Sort by packed status</option>
        </select>
        <button disabled={items.length === 0} onClick={onClearList}>
          Clear List
        </button>
      </div>
    </div>
  );
}

export { PackingList };
