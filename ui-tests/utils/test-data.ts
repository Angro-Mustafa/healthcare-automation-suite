/**
 * Test data constants for OrangeHRM automation.
 */

export const USERS = {
    admin: {
        username: "Admin",
        password: "admin123",
    }
} as const;

export const ROUTES = {
    login: "auth/login",
    dashboard: "dashboard/index",
    pim: "pim/viewEmployeeList",
    admin: "admin/viewSystemUsers",
    recruitment: "recruitment/viewCandidates",
    leave: "leave/viewLeaveModule"
} as const;

export const API_ENDPOINTS = {
    employees: "/web/index.php/api/v2/pim/employees",
    users: "/web/index.php/api/v2/admin/users"
} as const;
