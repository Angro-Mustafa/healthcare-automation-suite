package com.healthcare.base;

import io.qameta.allure.restassured.AllureRestAssured;
import io.restassured.RestAssured;
import io.restassured.builder.RequestSpecBuilder;
import io.restassured.filter.log.LogDetail;
import io.restassured.http.ContentType;
import io.restassured.specification.RequestSpecification;
import org.testng.annotations.BeforeClass;
import org.testng.annotations.BeforeSuite;

/**
 * Base test class for all REST Assured API tests.
 * Configures base URI, authentication, logging, and Allure reporting.
 */
public abstract class BaseTest {

    protected static final String BASE_URL =
            System.getProperty("base.url", "https://opensource-demo.orangehrmlive.com");

    protected static final String ADMIN_USERNAME =
            System.getProperty("admin.username", "Admin");
    protected static final String ADMIN_PASSWORD =
            System.getProperty("admin.password", "admin123");

    protected RequestSpecification adminSpec;
    protected RequestSpecification unauthenticatedSpec;

    @BeforeSuite(alwaysRun = true)
    public void globalSetup() {
        RestAssured.baseURI = BASE_URL;
        RestAssured.enableLoggingOfRequestAndResponseIfValidationFails(LogDetail.ALL);
    }

    @BeforeClass(alwaysRun = true)
    public void setUp() {
        // Admin request specification
        adminSpec = new RequestSpecBuilder()
                .setBaseUri(BASE_URL)
                .setContentType(ContentType.JSON)
                .setAccept(ContentType.JSON)
                .addHeader("Referer", BASE_URL)
                .addFilter(new AllureRestAssured())
                // Note: Demo demo uses session cookies. Basic Auth is used here as a placeholder for real API tokens.
                .setAuth(RestAssured.preemptive().basic(ADMIN_USERNAME, ADMIN_PASSWORD))
                .log(LogDetail.URI)
                .build();

        // Unauthenticated request specification
        unauthenticatedSpec = new RequestSpecBuilder()
                .setBaseUri(BASE_URL)
                .setContentType(ContentType.JSON)
                .setAccept(ContentType.JSON)
                .addFilter(new AllureRestAssured())
                .log(LogDetail.URI)
                .build();
    }

    /**
     * Create a request spec for a specific user.
     */
    protected RequestSpecification specForUser(String username, String password) {
        return new RequestSpecBuilder()
                .setBaseUri(BASE_URL)
                .setContentType(ContentType.JSON)
                .setAccept(ContentType.JSON)
                .addFilter(new AllureRestAssured())
                .setAuth(RestAssured.preemptive().basic(username, password))
                .log(LogDetail.URI)
                .build();
    }
}
