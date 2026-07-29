import SignInForm from "./SigInForm";
import SignUpForm from "./SigUpForm";
import AuthOverlay from "./AuthOverlay";

export default function AuthCard({
    isSignUp,
    onSwitchToSignIn,
    onSwitchToSignUp,
}) {
    return (
        <div className="relative h-[520px] w-full max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl">
            <SignInForm active={!isSignUp} />
            <SignUpForm active={isSignUp} />
            <AuthOverlay
                isSignUp={isSignUp}
                onSwitchToSignIn={onSwitchToSignIn}
                onSwitchToSignUp={onSwitchToSignUp}
            />
        </div>
    );
}
