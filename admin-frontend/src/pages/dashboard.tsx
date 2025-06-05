import { useAuth } from "../contexts/AuthContext"
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { Candidate } from "../types/types";

import { candidateService } from "../services/api";

export default function Dashboard() {

    const { currentAdmin, logout } = useAuth();
    const [allCandidates, setAllCandidates] =  useState<Candidate[]>([]);
    const router = useRouter();


    // Get all candidates upon mount
    useEffect(() => {
        fetchCandidates();
    }, [])

    const fetchCandidates = async () => {
        try {
            const allCandidates = await candidateService.getCandidates();
            console.log("C", allCandidates)
            setAllCandidates(allCandidates)
        } catch (error) {
            console.log("error fetching all candidates")
        }
    }

    // Redirect user if they are not logged in 
    useEffect(() => {
        if (!currentAdmin) {
            router.push("/")
        }
    }, [currentAdmin])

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