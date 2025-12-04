
const API_URL = "http://localhost:8000";
const API_PRIFIX = "api";
const API_VERSION = "v1";

// api constant
export const API_KEYS = {
    BASE_URL: `/${API_PRIFIX}/${API_VERSION}`,

    // RESOURCES
    ACCOUNT:"accounts",


    // login keys 
    EMAIL: "email",
    PASSWORD: "password",
    
} as const;

// api endpoint 

export const API_ENDPOINTS = {
    LOGIN: `${API_KEYS.BASE_URL}/${API_KEYS.ACCOUNT}/login/`,
} as const;