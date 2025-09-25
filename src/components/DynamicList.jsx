import React, { useState, useMemo } from "react";

export default function DynamicList() {
  const [items, setItems] = useState(["Alpha", "Bravo"]);
  const [text, setText] = useState("");

  const addItem = (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    setItems((prev) => [trimmed, ...prev]);
    setText("");
  };

  const removeItem = (idx) => {
    setItems((prev) => prev.filter((_, i) => i !== idx));
  };

  // tiny perf demo: memoized count
  const count = useMemo(() => items.length, [items]);

  return (
    <main>
      <h2>Dynamic List (updates & rendering)</h2>
      <form onSubmit={addItem} className="row">
        <input
          aria-label="New item"
          placeholder="Add item…"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      <p><strong>Total:</strong> {count}</p>
      <ul className="list">
        {items.map((v, i) => (
          <li key={`${v}-${i}`} className="list-item">
            <span>{v}</span>
            <button onClick={() => removeItem(i)} aria-label={`remove ${v}`}>×</button>
          </li>
        ))}
      </ul>
    </main>
  );
}
