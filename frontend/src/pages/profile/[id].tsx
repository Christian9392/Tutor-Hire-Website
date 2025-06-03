import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import userService from "@/services/userService";
import { User } from "@/types/user";

export default function Profile() {

    const router = useRouter();
    const { id } = router.query;
    const [user, setUser] = useState(null)

    // useEffect(() => {
    //     if (id) {
    //         fetchUser();
    //     }
    // })

    // const fetchUser = async () => {
    //     try {
    //         const data = await userService.getUser(id as string);


    //         setUser(data);
    //     } catch (error) {
    //         console.error("Error fetching user:", error);
    //     }
    // }

    return(
        <div>
            Welcome

            <button>Click here to go to TUTORS or LEcturers</button>
        </div>
    ) 
}