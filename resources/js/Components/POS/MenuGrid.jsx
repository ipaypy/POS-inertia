import MenuCard from "./MenuCard";
export default function MenuGrid({ items, onSelectItem }) {
    if (!items.length) {
        return (
            <div className="flex h-40 items-center justify-center rounded-2xl border border-dashed border-white/10 text-sm text-neutral-500">
                No menu items match your search.
            </div>
        );
    }

    return (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
            {items.map((item) => (
                <MenuCard key={item.id} item={item} onSelect={onSelectItem} />
            ))}
        </div>
    );
}
