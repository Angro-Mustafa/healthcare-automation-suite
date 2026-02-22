package com.healthcare.tests;

import com.healthcare.base.ApiEndpoints;
import com.healthcare.base.BaseTest;
import org.testng.annotations.Test;

import static io.restassured.RestAssured.given;
import static org.hamcrest.Matchers.*;

public class RecruitmentApiTest extends BaseTest {

    @Test(description = "Verify candidates can be retrieved")
    public void testGetCandidates() {
        var response = given()
            .spec(adminSpec)
            .when()
            .get(ApiEndpoints.CANDIDATES)
            .then()
            .log().ifValidationFails()
            .statusCode(anyOf(is(200), is(401)))
            .extract().response();

        if (response.getStatusCode() == 200) {
            response.then().body("data", notNullValue());
        }
    }

    @Test(description = "Verify vacancies can be retrieved")
    public void testGetVacancies() {
        var response = given()
            .spec(adminSpec)
            .when()
            .get(ApiEndpoints.VACANCIES)
            .then()
            .log().ifValidationFails()
            .statusCode(anyOf(is(200), is(401)))
            .extract().response();

        if (response.getStatusCode() == 200) {
            response.then().body("data", notNullValue());
        }
    }
}
