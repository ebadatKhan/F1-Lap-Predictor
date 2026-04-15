export default function SelectorGrid({ items, selectedId, onSelect, renderItem }) {
  return (
    <div className="selector-grid">
      {items.map((item) => {
        const id = item.id || item.name;
        return (
          <button
            key={id}
            className={`selector-item ${selectedId === id ? 'selected' : ''}`}
            type="button"
            onClick={() => onSelect(item)}
          >
            {renderItem(item)}
          </button>
        );
      })}
    </div>
  );
}
