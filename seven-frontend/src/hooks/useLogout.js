import { useAuthContext } from "./useAuthcontext";


export const useLogOut = () => {
    const {dispatch} = useAuthContext();
    const logout = () => {
        localStorage.removeItem("user");
        dispatch({ type: "LOGOUT" });
    };
    return { logout };
}