"use client";

import { useEffect, useState } from "react";
import { ShieldAlert } from "lucide-react";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [authorized, setAuthorized] = useState<boolean | null>(null);

    useEffect(() => {
        const email = localStorage.getItem("userEmail");
        const adminEmails = [
            "admin1@aurelia.com",
            "admin2@aurelia.com",
            "admin1@aurelia.example",
            "admin2@aurelia.example"
        ];

        if (!email) {
            window.location.href = "/login";
        } else if (!adminEmails.includes(email.toLowerCase().trim())) {
            // Return to user webview/dashboard
            window.location.href = "/dashboard";
        } else {
            setAuthorized(true);
        }
    }, []);

    if (authorized === null) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-obsidian text-gold text-lg gap-3">
                <ShieldAlert className="animate-pulse text-gold size-6" />
                Verifying administrative authorization...
            </div>
        );
    }

    return <>{children}</>;
}
