import { useNavigate } from "react-router-dom";
import {
    User,
    Award,
    LogOut,
} from "lucide-react";

import { ProfileDropdownItem } from "./ProfileDropdownItem";

interface Props {
    open: boolean;
    onClose: () => void;
    onLogout: () => void;
}

export function ProfileDropdown({
    open,
    onClose,
    onLogout,
}: Props) {
    const navigate = useNavigate();
    if (!open) return null;

    return (
        <>
            <div
                onClick={onClose}
                className="fixed inset-0 z-40"
            />

            <div className="absolute right-0 top-16 z-50 w-72 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl">
                <ProfileDropdownItem
                    icon={User}
                    title="My Profile"
                    onClick={() => {
                        navigate("/profile");
                        onClose();
                    }}
                />

                <ProfileDropdownItem
                    icon={Award}
                    title="My Certificates"
                    onClick={() => {
                        navigate("/certificates");
                        onClose();
                    }}
                />


                <div className="my-2 h-px bg-slate-200" />

                <ProfileDropdownItem
                    icon={LogOut}
                    title="Logout"
                    danger
                    onClick={() => {
                        onClose();
                        onLogout();
                    }}
                />
            </div>
        </>
    );
}