import { Mail, Lock } from "lucide-react";
import SocialButton from "./SocialButton";
import GooglePlusIcon from "./GooglePlusIcon";

export default function SocialLoginRow() {
    return (
        <div className="mt-2 flex gap-3">
            <SocialButton icon={Mail} />
            <SocialButton icon={GooglePlusIcon} />
            <SocialButton icon={Lock} />
        </div>
    );
}
