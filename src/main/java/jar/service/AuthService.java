package jar.service;

import jar.dto.AuthRequest;
import jar.dto.AuthResponse;
import jar.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.HashMap;
import java.util.Map;

@Service
public class AuthService {

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private PasswordEncoder passwordEncoder;

    // In-memory user store (replace with database in production)
    private Map<String, String> users = new HashMap<>();

    public AuthService() {
        // Default user credentials (password: password123)
        users.put("admin", "$2a$10$slYQmyNdGzin7olVN3p5Be7DlH.PKZbv5H8KnzzVgXXbVxzy990He");
        users.put("user", "$2a$10$slYQmyNdGzin7olVN3p5Be7DlH.PKZbv5H8KnzzVgXXbVxzy990He");
    }

    public AuthResponse login(AuthRequest authRequest) {
        String username = authRequest.getUsername();
        String password = authRequest.getPassword();

        // Check if user exists and password is correct
        if (users.containsKey(username)) {
            String storedPassword = users.get(username);
            if (passwordEncoder.matches(password, storedPassword)) {
                String token = jwtUtil.generateToken(username);
                return new AuthResponse(token, username);
            }
        }

        return new AuthResponse("Invalid username or password");
    }

    public AuthResponse register(AuthRequest authRequest) {
        String username = authRequest.getUsername();
        String password = authRequest.getPassword();

        if (users.containsKey(username)) {
            return new AuthResponse("Username already exists");
        }

        String encodedPassword = passwordEncoder.encode(password);
        users.put(username, encodedPassword);
        String token = jwtUtil.generateToken(username);
        return new AuthResponse(token, username);
    }
}
