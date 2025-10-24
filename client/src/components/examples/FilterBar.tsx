import { FilterBar } from '../FilterBar';
import { useState } from 'react';

export default function FilterBarExample() {
  const [sortBy, setSortBy] = useState('match');
  const [filters, setFilters] = useState<string[]>(['Vegetarian']);

  const toggleFilter = (filter: string) => {
    setFilters(prev =>
      prev.includes(filter)
        ? prev.filter(f => f !== filter)
        : [...prev, filter]
    );
  };

  return (
    <FilterBar
      sortBy={sortBy}
      onSortChange={setSortBy}
      selectedFilters={filters}
      onFilterToggle={toggleFilter}
    />
  );
}
