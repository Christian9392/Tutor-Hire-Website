import { useAuth } from "@/contexts/AuthContext"

export default function Dashboard() {

    const { currentAdmin, logout } = useAuth();

    return (
        <div>

            {currentAdmin && <a href="/">logout</a>}

            This is the dashboard
            {currentAdmin?.email}
        </div>
    )
}