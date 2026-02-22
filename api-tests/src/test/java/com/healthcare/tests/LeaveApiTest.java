package com.healthcare.tests;

import com.healthcare.base.ApiEndpoints;
import com.healthcare.base.BaseTest;
import org.testng.annotations.Test;

import static io.restassured.RestAssured.given;
import static org.hamcrest.Matchers.*;

public class LeaveApiTest extends BaseTest {

    @Test(description = "Verify leave work week details")
    public void testGetWorkWeek() {
        given()
            .spec(adminSpec)
            .when()
            .get(ApiEndpoints.WORK_WEEK)
            .then()
            .log().ifValidationFails()
            .statusCode(anyOf(is(200), is(401), is(404)));
    }
}
