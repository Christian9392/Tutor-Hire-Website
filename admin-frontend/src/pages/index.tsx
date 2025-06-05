
import { useEffect, useState } from "react";
import { Admin } from "../types/types";
import { adminService } from "../services/api";

export default function Home() {


	const [currentAdmin, setCurrentAdmin] = useState<Admin>()

	useEffect(() => {
		adminService.getAdmin("1").then(setCurrentAdmin)
	}, [])
  	return (
		<div>
			Hello world
			{currentAdmin?.user.email}
		</div>
  	)
}