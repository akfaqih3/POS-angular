

// routes constant
export const PAGES_ROUTES = {
    HOME:'home',
    AUTH:'auth',
    DASHBOARD:'dashboard',
} as const;


export const AUTH_ROUTES = {
    LOGIN:`${PAGES_ROUTES.AUTH}/login`,
} as const;