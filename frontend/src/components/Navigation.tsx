import React from "react";
import { useAuth } from "../context/AuthContext";
import Link from "next/link";
import { FaGraduationCap, FaChalkboardTeacher, FaUserGraduate, FaCalendarAlt, FaSignOutAlt, FaUserAlt } from "react-icons/fa";

const Navigation = () => {

    const { currentUser, logout } = useAuth();

    return (
    	<nav className="nav">
      		<ul className="nav-list">
        		<li className="nav-item">
					<Link href="/" className="nav-link">
					<span className="nav-icon"><FaGraduationCap /></span> Home </Link>
        		</li>

				{currentUser?.userRole === "Candidate" ? (
					<li className="nav-item">
						<Link href="/candidates" className="nav-link">
						<span className="nav-icon"><FaUserGraduate /></span> Candidates </Link>
					</li>
					) : (

					currentUser?.userRole === "Lecturer" && (
						<li className="nav-item">
							<Link href="/lecturers" className="nav-link">
							<span className="nav-icon"><FaChalkboardTeacher /></span> Lecturers </Link>
						</li>
					)
        		)}	

				{currentUser ? (
					<>
						<li className="nav-item">
							<Link href="/" onClick={logout} className="nav-link">
							<span className="nav-icon"><FaSignOutAlt /></span> Sign out </Link>
						</li>

						<li className="nav-item">
							<Link href={`/profile/${currentUser.user_id}`} className="nav-link">
							<span className="nav-icon"><FaUserAlt/></span> Profile </Link>
						</li>
					</>
				) : (
					<>	
						<li className="nav-item">
							<Link href="/sign-in" className="nav-link">
							<span className="nav-icon"><FaUserGraduate /></span> Sign in </Link>
						</li>

						<li className="nav-item">
							<Link href="/sign-up" className="nav-link">
							<span className="nav-icon"><FaCalendarAlt /></span> Sign up </Link>
						</li>
					</>
				)}
			</ul>
		</nav>
	);
};

export default Navigation;