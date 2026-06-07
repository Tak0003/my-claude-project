import type { FilterType } from '../types/todo';

interface Props {
  filter: FilterType;
  onFilterChange: (f: FilterType) => void;
  activeCount: number;
  completedCount: number;
  totalCount: number;
}

const TABS: { key: FilterType; label: string }[] = [
  { key: 'all', label: 'すべて' },
  { key: 'active', label: '未完了' },
  { key: 'completed', label: '完了済み' },
];

export function TodoFilter({ filter, onFilterChange, activeCount, completedCount, totalCount }: Props) {
  const countFor = (key: FilterType) =>
    key === 'all' ? totalCount : key === 'active' ? activeCount : completedCount;

  return (
    <div className="filter">
      {TABS.map(({ key, label }) => (
        <button
          key={key}
          className={`filter__btn ${filter === key ? 'filter__btn--active' : ''}`}
          onClick={() => onFilterChange(key)}
        >
          {label}
          <span className="filter__count">{countFor(key)}</span>
        </button>
      ))}
    </div>
  );
}
