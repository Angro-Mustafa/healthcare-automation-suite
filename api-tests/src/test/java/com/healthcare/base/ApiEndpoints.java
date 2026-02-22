package com.healthcare.base;

/**
 * Centralized API endpoint constants for OrangeHRM REST API.
 * All endpoints are relative to the base URI.
 */
public final class ApiEndpoints {

    private ApiEndpoints() {
        // Utility class - prevent instantiation
    }

    // ==================== Base Paths ====================
    // Note: OrangeHRM v2 API paths
    public static final String API_BASE = "/web/index.php/api/v2";

    // ==================== PIM (Employee) Management ====================
    public static final String EMPLOYEES = API_BASE + "/pim/employees";
    public static final String EMPLOYEE_DETAIL = API_BASE + "/pim/employees/%d";

    // ==================== Admin / User Management ====================
    public static final String USERS = API_BASE + "/admin/users";
    public static final String LOCATIONS = API_BASE + "/admin/organization/locations";

    // ==================== Authentication / Session ====================
    // For demo apps, session is often handled via form login first
    public static final String LOGIN = "/web/index.php/auth/login";

    // ==================== Recruitment Management ====================
    public static final String CANDIDATES = API_BASE + "/recruitment/candidates";
    public static final String VACANCIES = API_BASE + "/recruitment/vacancies";

    // ==================== Admin / Job Management ====================
    public static final String JOB_TITLES = API_BASE + "/admin/job-titles";
    public static final String WORK_WEEK = API_BASE + "/leave/work-week";

    // ==================== Helper Methods ====================

    /**
     * Get a specific resource by ID.
     */
    public static String byId(String base, int id) {
        return String.format(base, id);
    }
}
