import { useForm } from "@inertiajs/react";
import { User, Mail, Lock } from "lucide-react";
import FieldInput from "./FieldInput";
import SocialLoginRow from "./SocialLoginRow";
import { useToast } from "@/Hooks/useToast";

export default function SignUpForm({ active }) {
    const { data, setData, post, processing } = useForm({
        name: "",
        email: "",
        password: "",
    });
    const toast = useToast();

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("register"), {
            onSuccess: () => {
                toast.success("Register successful");
            },
            onError: (errors) => {
                toast.error(errors.message);
            },
        });
    };

    return (
        <div
            className={`absolute top-0 h-full w-1/2 transition-all duration-700 ease-in-out ${
                active ? "left-1/2 z-20 opacity-100" : "left-1/2 z-10 opacity-0"
            }`}
        >
            <form
                onSubmit={handleSubmit}
                className="flex h-full flex-col items-center justify-center gap-3 px-10"
            >
                <h1 className="text-2xl font-bold text-teal-500">
                    Create Account
                </h1>

                <SocialLoginRow />

                <p className="mt-1 text-xs text-neutral-400">
                    or use your email for registration:
                </p>

                <FieldInput
                    icon={User}
                    type="text"
                    placeholder="Name"
                    value={data.name}
                    onChange={(v) => setData("name", v)}
                />
                <FieldInput
                    icon={Mail}
                    type="email"
                    placeholder="Email"
                    value={data.email}
                    onChange={(v) => setData("email", v)}
                />
                <FieldInput
                    icon={Lock}
                    type="password"
                    placeholder="Password"
                    value={data.password}
                    onChange={(v) => setData("password", v)}
                />

                <button
                    type="submit"
                    disabled={processing}
                    className="mt-3 w-full max-w-[220px] rounded-full bg-teal-500 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-teal-600 disabled:opacity-50"
                >
                    Sign Up
                </button>
            </form>
        </div>
    );
}
