export default function SocialButton({ icon: Icon }) {
    return (
        <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 text-neutral-500 transition-colors hover:border-teal-400 hover:text-teal-500"
        >
            <Icon size={15} />
        </button>
    );
}
