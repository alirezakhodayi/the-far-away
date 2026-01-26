import { useState } from "react";
import type { IItem } from "../types/item-interface";

interface IProps {
  onAddItem: (i: IItem) => void;
}
function Form({ onAddItem }: IProps) {
  const [quantity, setQuantity] = useState(1);
  const [description, setDescription] = useState("");

  function handleChangeQuantity(e: React.ChangeEvent<HTMLSelectElement>) {
    setQuantity(+e.target.value);
  }
  function handleChangeDescription(e: React.ChangeEvent<HTMLInputElement>) {
    setDescription(e.target.value);
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!description) return;

    const newItem: IItem = {
      id: Date.now(),
      description,
      quantity,
      packed: false,
    };

    onAddItem(newItem);

    setDescription("");
    setQuantity(1);
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h3>What do you need for your 😍 trip?</h3>
      <select value={quantity} onChange={handleChangeQuantity}>
        {Array.from({ length: 20 }, (_, i) => i + 1).map((num) => (
          <option key={num} value={num}>
            {num}
          </option>
        ))}
      </select>
      <input
        type="text"
        placeholder="Item..."
        value={description}
        onChange={handleChangeDescription}
      />
      <button>Add</button>
    </form>
  );
}
export { Form };
