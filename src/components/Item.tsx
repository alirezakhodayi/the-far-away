import type { IItem } from "../types/list-interface";

interface IProps {
  item: IItem;
}

function Item({ item }: IProps) {
  return (
    <li>
      <span style={item.packed ? { textDecoration: "line-through" } : {}}>
        {item.quantity} {item.description}
      </span>
      <button>❌</button>
    </li>
  );
}
export { Item };
