package jar.security;

import java.util.Date;

public interface JwtProvider {
    
    /**
     * Generate JWT token from username
     * @param username the username
     * @return JWT token string
     */
    String generateToken(String username);
    
    /**
     * Extract username from JWT token
     * @param token the JWT token
     * @return username string
     */
    String extractUsername(String token);
    
    /**
     * Extract token expiration date
     * @param token the JWT token
     * @return expiration date
     */
    Date extractExpiration(String token);
    
    /**
     * Validate JWT token
     * @param token the JWT token
     * @return true if token is valid, false otherwise
     */
    Boolean validateToken(String token);
    
    /**
     * Check if token is expired
     * @param token the JWT token
     * @return true if expired, false otherwise
     */
    Boolean isTokenExpired(String token);
}
