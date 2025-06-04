import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import userService from "@/services/userService";
import { ProfileDTO } from "@/types/user";
import { useAuth } from "../../context/AuthContext";


export default function Profile() {

    const router = useRouter();
    const { currentUser } = useAuth();
    const { id } = router.query;
    const [ user, setUser] = useState<ProfileDTO>();

    const [ errorMessage, setErrorMessage ] = useState<string>("");

    // Fetch user upon mount
    useEffect(() => {

        // check for valid id

        if (typeof id === "number") {
            console.log("e");
            fetchUser();
        }
        else {
            // setERROR
            console.log("error fetching profile");
            setErrorMessage("Unauthorized access");
        }
    }, [id])

    const fetchUser = async () => {
        try {
            const data: ProfileDTO = await userService.getProfileDTO(id as string);
            // console.log("eAS)(U*DIHJOASDI)(AOJDU", data)

            // Check that current logged in user only has access to this page
            if (user?.user_id === currentUser?.user_id) {
                console.log("a");
            }

            console.log(user?.user_id);
            console.log(currentUser?.user_id);

            setUser(data)

        } catch (error) {
            console.error("Error fetching user:", error);
        }
    }

    return(
        <div>
            Welcome

            {errorMessage ? 
            
            <div> <p>{errorMessage}</p> <button>Click here to go home</button></div> :
            
            <button>Click here to go to TUTORS or LEcturers</button>
            }
        </div>
    ) 
}