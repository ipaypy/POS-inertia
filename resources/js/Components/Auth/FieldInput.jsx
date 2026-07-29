export default function FieldInput({
    icon: Icon,
    type,
    placeholder,
    value,
    onChange,
}) {
    return (
        <label className="flex w-full items-center gap-2 rounded-lg bg-neutral-100 px-3.5 py-2.5">
            <Icon size={15} className="shrink-0 text-neutral-400" />
            <input
                type={type}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="w-full bg-transparent text-sm text-neutral-700 placeholder:text-neutral-400 border-none outline-none focus:outline-none focus:ring-0"
            />
        </label>
    );
}
