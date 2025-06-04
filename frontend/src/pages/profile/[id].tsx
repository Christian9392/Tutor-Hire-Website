import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import userService from "@/services/userService";
import { ProfileDTO } from "@/types/user";


export default function Profile() {

    interface userData {
        email: string,
        name: string,
        joinDate: Date,
        roleType: string
    }

    const router = useRouter();
    const { id } = router.query;
    const [user, setUser] = useState(null)

    useEffect(() => {
        if (id) {
            // console.log("a",id)
            fetchUser();
        }
    }, [id])

    const fetchUser = async () => {
        try {
            const data: ProfileDTO = await userService.getProfileDTO(id as string);
            console.log("eAS)(U*DIHJOASDI)(AOJDU", data)



            // setUser(data);
        } catch (error) {
            console.error("Error fetching user:", error);
        }
    }

    return(
        <div>
            Welcome

            <button>Click here to go to TUTORS or LEcturers</button>
        </div>
    ) 
}