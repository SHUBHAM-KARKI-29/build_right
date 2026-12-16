
package build_right_backend.service;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class JwtServiceTest {

    private final JwtService jwtService = new JwtService();

    @Test
    void generateToken_shouldReturnToken() {

        String token = jwtService.generateToken("test@example.com");

        assertNotNull(token);
        assertFalse(token.isEmpty());
    }

    @Test
    void extractEmail_shouldReturnEmail() {

        String token = jwtService.generateToken("test@example.com");

        String email = jwtService.extractEmail(token);

        assertEquals("test@example.com", email);
    }

    @Test
    void isTokenValid_shouldReturnTrueForMatchingEmail() {

        String token = jwtService.generateToken("test@example.com");

        boolean result = jwtService.isTokenValid(
                token,
                "test@example.com"
        );

        assertTrue(result);
    }

    @Test
    void isTokenValid_shouldReturnFalseForDifferentEmail() {

        String token = jwtService.generateToken("test@example.com");

        boolean result = jwtService.isTokenValid(
                token,
                "another@example.com"
        );

        assertFalse(result);
    }

    @Test
    void isTokenValid_shouldReturnFalseForInvalidToken() {

        boolean result = jwtService.isTokenValid(
                "invalid-token",
                "test@example.com"
        );

        assertFalse(result);
    }
}
