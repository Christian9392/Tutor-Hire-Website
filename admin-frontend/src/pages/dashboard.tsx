import { useAuth } from "../contexts/AuthContext";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { Candidate } from "../types/types";
import { candidateService } from "../services/api";
import Link from "next/link";

export default function Dashboard() {
    const { currentAdmin, logout } = useAuth();
    const [allCandidates, setAllCandidates] = useState<Candidate[]>([]);
    const router = useRouter();

    // Redirect user if they are not logged in
    useEffect(() => {
        if (!currentAdmin) {
            router.push("/");
        }
    }, [currentAdmin]);

    // Fetch all candidates on mount
    useEffect(() => {
        fetchCandidates();
    }, []);

    const fetchCandidates = async () => {
        try {
            const candidates = await candidateService.getCandidates();
            setAllCandidates(candidates);
        } catch (error) {
            console.error("Error fetching candidates");
        }
    };

    return (
        <div>
            {currentAdmin && (
                <div>
                    <h2>Welcome {currentAdmin.user.username}</h2>
                    <Link href="/" onClick={logout} className="nav-link">Logout</Link>
                </div>
            )}

            <div>
                <h2>Manage Candidate Logins</h2>
                <p>All candidates of the TeachTeam System:</p>
                {allCandidates.map(candidate => (
                    <div key={candidate.candidate_id}>
                        {candidate.user.username}
                    </div>
                ))}
            </div>
        </div>
    );
}
