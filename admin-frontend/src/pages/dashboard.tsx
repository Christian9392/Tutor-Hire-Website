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

            {currentAdmin && <a href="/">logout</a>}

            All candidates of the TeachTeam System
            {allCandidates.map(candidate => (
            <div key={candidate.candidate_id}> 
                {candidate.user.username}
            </div>
            ))}
        </div>
    )
}