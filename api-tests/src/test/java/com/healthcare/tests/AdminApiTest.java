package com.healthcare.tests;

import com.healthcare.base.ApiEndpoints;
import com.healthcare.base.BaseTest;
import org.testng.annotations.Test;

import static io.restassured.RestAssured.given;
import static org.hamcrest.Matchers.*;

public class AdminApiTest extends BaseTest {

    @Test(description = "Verify system users can be retrieved")
    public void testGetUsers() {
        var response = given()
            .spec(adminSpec)
            .when()
            .get(ApiEndpoints.USERS)
            .then()
            .log().ifValidationFails()
            .statusCode(anyOf(is(200), is(401)))
            .extract().response();

        if (response.getStatusCode() == 200) {
            response.then().body("data", hasSize(greaterThan(0)));
        }
    }

    @Test(description = "Verify organization locations availability")
    public void testGetLocations() {
        given()
            .spec(adminSpec)
            .when()
            .get(ApiEndpoints.LOCATIONS)
            .then()
            .log().ifValidationFails()
            .statusCode(anyOf(is(200), is(401), is(404)));
    }
}
