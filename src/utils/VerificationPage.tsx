import { useEffect, useState } from "react";
import { AuthService } from "../Services/authService";
import { useNavigate } from "react-router-dom";
import { CircularProgress } from "@mui/material";
import axios from "axios";
import Cookies from "js-cookie";

export default function VerificationPage() {
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const verifyUser = async () => {
            try {
                const user = AuthService.getUser();
                const token = Cookies.get('authToken');

                if (!user) {
                    // No user found, logout and stop loading
                    AuthService.logout();
                    setLoading(false);
                    return;
                }

                // Make API call to verify system access
                const response = await axios.post(
                    "http://localhost:5000/api/v1/hospitals/check-system-access",
                    { hospitalId: user.hospital, system: "Patient System", userId: user.id },
                    { headers: { Authorization: `Bearer ${token}` } }
                );

                if (response.data.isActive) {
                    // If API returns access granted, navigate to dashboard
                    navigate("/dashboard", { replace: true });
                } else {
                    // Access denied: logout user
                    AuthService.logout();
                }
            } catch (error) {
                console.error("Verification failed:", error);
                AuthService.logout();
            } finally {
                setLoading(false);
            }
        };

        verifyUser();
    }, []);

    return (
        <div className="flex flex-col items-center justify-center h-screen text-lg font-semibold gap-4">
            {loading ? (
                <>
                    <span>Verifying session...</span>
                    <CircularProgress color="primary" />
                </>
            ) : (
                <span>Redirecting...</span>
            )}
        </div>
    );
}
