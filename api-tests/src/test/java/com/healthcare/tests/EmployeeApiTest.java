package com.healthcare.tests;

import com.healthcare.base.ApiEndpoints;
import com.healthcare.base.BaseTest;
import io.restassured.RestAssured;
import io.restassured.http.ContentType;
import org.testng.annotations.BeforeClass;
import org.testng.annotations.Test;

import static io.restassured.RestAssured.given;
import static org.hamcrest.Matchers.*;

public class EmployeeApiTest extends BaseTest {

    @Test(description = "Get list of all employees")
    public void testGetEmployees() {
        var response = given()
            .spec(adminSpec)
            .when()
            .get(ApiEndpoints.EMPLOYEES)
            .then()
            .log().ifValidationFails()
            .statusCode(anyOf(is(200), is(401)))
            .extract().response();

        if (response.getStatusCode() == 200) {
            response.then().body("data", notNullValue());
        }
    }

    @Test(description = "Get specific employee detail")
    public void testGetEmployeeDetail() {
        var response = given()
            .spec(adminSpec)
            .when()
            .get(ApiEndpoints.byId(ApiEndpoints.EMPLOYEE_DETAIL, 7))
            .then()
            .log().ifValidationFails()
            .statusCode(anyOf(is(200), is(401), is(404)))
            .extract().response();

        if (response.getStatusCode() == 200) {
            response.then().body("data", notNullValue());
        }
    }
}
