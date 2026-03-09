interface FilterSectionProps {
  title: string;
  options: string[];
  selected: string[];
  onToggle: (value: string) => void;
}

export function FilterSection({ title, options, selected, onToggle }: FilterSectionProps) {
  return (
    <div className="filter-section">
      <p className="filter-section__title">{title}</p>
      <div className="filter-section__list">
        {options.map((opt) => (
          <label
            key={opt}
            className={`filter-option ${selected.includes(opt) ? 'filter-option--active' : ''}`}
          >
            <input
              type="checkbox"
              checked={selected.includes(opt)}
              onChange={() => onToggle(opt)}
            />
            <span className="filter-option__label">{opt}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
