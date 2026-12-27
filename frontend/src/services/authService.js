
const API_BASE_URL = "http://localhost:8085/api";

// Login user using Spring Boot authentication API
export async function loginUser(email, password) {

    const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email: email,
            password: password
        })
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(
            data.message || "Login failed. Please check your credentials."
        );
    }

    if (!data.token) {
        throw new Error("Login response does not contain a JWT token.");
    }

    // Store JWT for the current browser session
    sessionStorage.setItem("eventease_token", data.token);
    sessionStorage.setItem(
        "eventease_token_type",
        data.tokenType || "Bearer"
    );

    return data;
}

// Get currently stored JWT
export function getToken() {
    return sessionStorage.getItem("eventease_token");
}

// Get authorization header for protected API requests
export function getAuthHeader() {

    const token = getToken();

    if (!token) {
        return {};
    }

    const tokenType =
        sessionStorage.getItem("eventease_token_type") || "Bearer";

    return {
        Authorization: `${tokenType} ${token}`
    };
}

// Logout user
export function logoutUser() {
    sessionStorage.removeItem("eventease_token");
    sessionStorage.removeItem("eventease_token_type");
}
