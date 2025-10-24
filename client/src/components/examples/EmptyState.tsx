import { EmptyState } from '../EmptyState';

export default function EmptyStateExample() {
  return (
    <div className="space-y-8">
      <EmptyState type="no-ingredients" />
      <EmptyState type="no-recipes" />
    </div>
  );
}
