import { useState } from "react";
import { useAuthContext } from "./useAuthcontext";
import { useNavigate } from "react-router-dom";

export const useLogin = () => {
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const { dispatch } = useAuthContext();
    const navigate = useNavigate();
    const login = async (Email, Password) => {
        setLoading(true);
        setError("");
        // console.log("Hi"")
        const response = await fetch("http://localhost:8080/api/users/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ email: Email, password: Password }),
        });

        const data = await response.json();
        if (!response.ok) {
            console.log("Hi")
            console.log(data.message);
            setError(data.message);
            setLoading(false);
            if (response.status === 401) {
                localStorage.setItem("email", Email)
                navigate("/register/emailverification");
            }
            return;
        }

        if (response.ok) {
            localStorage.setItem("user", JSON.stringify(data));

            dispatch({ type: "LOGIN", payload: data });
            setLoading(false);
        }
    };

    const oAuth = async (username, email, profilePicture, access_token) => {
        setLoading(true);
        setError("");
        const response = await fetch("http://localhost:8080/api/users/oauth", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ username: username, email: email, profilePicture: profilePicture, accessToken: access_token }),
        });

        const data = await response.json();
        if (!response.ok) {
            setError(data.message);
            setLoading(false);
            return;
        }

        if (response.ok) {
            localStorage.setItem("user", JSON.stringify(data));

            dispatch({ type: "LOGIN", payload: data });
            setLoading(false);
        }
    }

    return { login, oAuth, error, loading };
};