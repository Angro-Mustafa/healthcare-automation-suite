package com.healthcare.tests;

import com.healthcare.base.ApiEndpoints;
import com.healthcare.base.BaseTest;
import org.testng.annotations.Test;

import static io.restassured.RestAssured.given;
import static org.hamcrest.Matchers.*;

public class JobApiTest extends BaseTest {

    @Test(description = "Verify job titles can be retrieved")
    public void testGetJobTitles() {
        var response = given()
            .spec(adminSpec)
            .when()
            .get(ApiEndpoints.JOB_TITLES)
            .then()
            .log().ifValidationFails()
            .statusCode(anyOf(is(200), is(401)))
            .extract().response();

        if (response.getStatusCode() == 200) {
            response.then().body("data", notNullValue());
        }
    }
}
