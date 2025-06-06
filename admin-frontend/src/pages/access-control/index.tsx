import { useEffect, useState } from "react";
import { userService } from "../../services/api";
import { User } from "../../types/types";

export default function AccessControl() {
    const [allUsers, setAllUsers] = useState<User[]>([]);

    // Fetch all users when the component mounts
    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const users = await userService.getAllUsers();
            setAllUsers(users);
        } catch (error) {
            console.error("Error fetching users");
        }
    };

    const toggleBlockStatus = async (userId: string, isBlocked: boolean) => {
        try {
            // Call the backend to toggle block status
            const updatedUser = await userService.updateUserBlockStatus(userId, !isBlocked);
            console.log(updatedUser)
            
            // Update local state to reflect changes
            setAllUsers(prevUsers =>
                prevUsers.map(user =>
                    user.user_id === userId
                        ? { ...user, is_blocked: !isBlocked }
                        : user
                )
            );
        } catch (error) {
            console.error("Error updating block status", error);
        }
    };

    return (
        <div>
            <h2>Manage User Logins</h2>
            <p>All Users of the TeachTeam System:</p>
            {allUsers.map(user => (
                <div key={user.user_id}>
                    <div>
                        {user.username} - {user.is_blocked ? "Blocked" : "Not Blocked"}
                        <button
                            onClick={() => toggleBlockStatus(user.user_id, user.is_blocked)}
                        >
                            {user.is_blocked ? "Unblock" : "Block"}
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}
