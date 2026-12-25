interface ArticleSortDropdownProps {
  sortOrder: string;
  setSortOrder: (sortOrder: string) => void;
}

export default function ArticleSortDropdown({
  sortOrder,
  setSortOrder,
}: ArticleSortDropdownProps) {
  return (
    <div className="flex justify-center mt-6">
      <div className="flex items-center gap-3">
        <label htmlFor="sort" className="font-medium text-sm">
          Sort by:
        </label>
        <select
          id="sort"
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="border px-3 py-1.5 text-sm bg-background shadow-sm focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="az">Alphabetical (A-Z)</option>
          <option value="za">Alphabetical (Z-A)</option>
        </select>
      </div>
    </div>
  );
}
