import { useState } from "react";
import { Head } from "@inertiajs/react";
import AuthCard from "@/Components/Auth/AuthCard";
export default function Login() {
    const [isSignUp, setIsSignUp] = useState(false);

    return (
        <>
            <Head title={isSignUp ? "Create Account" : "Sign In"} />

            <div className="flex min-h-screen items-center justify-center bg-neutral-100 px-4 py-10">
                <AuthCard
                    isSignUp={isSignUp}
                    onSwitchToSignIn={() => setIsSignUp(false)}
                    onSwitchToSignUp={() => setIsSignUp(true)}
                />
            </div>
        </>
    );
}
