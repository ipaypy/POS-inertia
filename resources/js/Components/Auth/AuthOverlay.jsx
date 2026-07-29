export default function AuthOverlay({
    isSignUp,
    onSwitchToSignIn,
    onSwitchToSignUp,
}) {
    return (
        <div
            className={`absolute top-0 left-1/2 z-30 h-full w-1/2 overflow-hidden transition-transform duration-700 ease-in-out ${
                isSignUp ? "-translate-x-full" : "translate-x-0"
            }`}
        >
            <div
                className={`relative left-[-100%] h-full w-[200%] bg-gradient-to-br from-teal-400 to-emerald-600 transition-transform duration-700 ease-in-out ${
                    isSignUp ? "translate-x-1/2" : "translate-x-0"
                }`}
            >
                {/* decorative shapes */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-20">
                    <div className="absolute -left-6 top-16 h-16 w-16 rotate-45 rounded-lg border-2 border-white" />
                    <div className="absolute right-10 top-1/2 h-24 w-24 -translate-y-1/2 rotate-45 bg-white/30" />
                    <div className="absolute bottom-10 left-1/3 h-10 w-10 rotate-45 border-2 border-white" />
                </div>

                <div className="flex items-center gap-1.5 px-8 pt-6 text-white/90">
                    <div className="flex h-6 w-6 items-center justify-center rounded border border-white/60 text-[9px] font-bold">
                        P
                    </div>
                    <span className="text-xs font-medium tracking-wide">
                        Pakecho
                    </span>
                </div>

                {/* Left half text (visible when NOT sign up) */}
                <div className="absolute left-0 top-0 flex h-full w-1/2 flex-col items-center justify-center px-10 text-center text-white">
                    <h1 className="text-2xl font-bold">Welcome Back!</h1>
                    <p className="mt-3 text-sm text-white/80">
                        To keep connected with us please login with your
                        personal info
                    </p>
                    <button
                        type="button"
                        onClick={onSwitchToSignIn}
                        className="mt-6 rounded-full border-2 border-white px-8 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-white/10"
                    >
                        Sign In
                    </button>
                </div>

                {/* Right half text (visible when sign up) */}
                <div className="absolute right-0 top-0 flex h-full w-1/2 flex-col items-center justify-center px-10 text-center text-white">
                    <h1 className="text-2xl font-bold">Hello, Friend!</h1>
                    <p className="mt-3 text-sm text-white/80">
                        Enter your personal details and start your journey with
                        us
                    </p>
                    <button
                        type="button"
                        onClick={onSwitchToSignUp}
                        className="mt-6 rounded-full border-2 border-white px-8 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-white/10"
                    >
                        Sign Up
                    </button>
                </div>
            </div>
        </div>
    );
}
