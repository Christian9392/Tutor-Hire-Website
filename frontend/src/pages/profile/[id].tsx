import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/router";
import userService from "@/services/userService";
import { ProfileData } from "@/types/user";
import { useAuth } from "../../context/AuthContext";
import Section from "@/components/Section";


export default function Profile() {

    const router = useRouter();
    const { currentUser } = useAuth();
    const { id } = router.query;
    const [ user, setUser] = useState<ProfileData>();

    const [loading, setLoading] = useState<boolean>(true); 
    const [ errorMessage, setErrorMessage ] = useState<string>("");


    const fetchUser = useCallback(async () => {
        try {

            // Check that current logged in user only has access to this page
            const data: ProfileData = await userService.getProfileDTO(id as string);
            if (data?.user_id === currentUser?.user_id) {
                setErrorMessage("");
                setUser(data)
            }
            else {
                setErrorMessage("Unauthorized access");
            }

        } catch (error) {
            console.error("Error fetching user:", error);
        } finally {
            setTimeout(() => {
                setLoading(false)
            }, 1000)
            setLoading(false)
        }
    }, [id, currentUser]);

    // Fetch user upon mount
    useEffect(() => {

        // check that id is a valid input and a number
        if (!router.isReady) {
            return;
        }

        if (typeof id === "string" && !isNaN(parseInt(id, 10)) && id) {
            fetchUser();
        }
        else {
            setTimeout(() => {
                setLoading(false)
            }, 1000)
            // setLoading(false)

            setErrorMessage("Unauthorized access");
        }
    }, [id, router.isReady, fetchUser])
    

    if (loading) {
        return <div className="main">Loading...</div>;
    }

    return(

        <div>
            
            {errorMessage ? (
                <div className="main">
                {errorMessage}
            </div>
            ) : (

            <div className="main">
                
                <Section title={`Welcome ${user?.username}`}> </Section>

                <Section title="Profile">
                    <div>
                        <p> email: {user?.email}</p>
                        <p> date joined: {user?.joinDate.toLocaleString()}</p>
                        <p> role: {user?.userRole}</p>
                    </div>
                </Section>

                <Section title={`${user?.userRole}'s Page`}>
                    <div>
                        {user?.userRole === "Candidate" ? <a href="../candidates">Candidate's Page</a> : <a href="../lecturers">Lecturer's Page</a>}
                    </div>
                </Section>
            </div>

            )};
        </div>
    ) 
}