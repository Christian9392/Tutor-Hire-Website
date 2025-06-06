// pages/dashboard.tsx
import { useAuth } from "../contexts/AuthContext";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function Dashboard() {
    const { currentAdmin, logout } = useAuth();
    const router = useRouter();

    // Redirect user if they are not logged in
    useEffect(() => {
        if (!currentAdmin) {
            router.push("/");
        }
    }, [currentAdmin]);

    return (
        <div>
            {currentAdmin && (
                <div>
                    <h2>Welcome {currentAdmin.user.username}</h2>
                    <Link href="/" onClick={logout} className="nav-link">Logout</Link>
                </div>
            )}

            <div>
                <h2>Manage Candidates</h2>
                <button
                    onClick={() => router.push("/candidate-management")}
                >
                    Manage Candidates
                </button>
            </div>
        </div>
    );
}
