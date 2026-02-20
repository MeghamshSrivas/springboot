package jar.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import jar.dto.P;
import jar.dto.AuthRequest;
import jar.dto.AuthResponse;
import jar.service.AuthService;

@RestController
public class Index {

    @Autowired
    private P p;

    @Autowired
    private AuthService authService;

    @GetMapping("/")
    public P m() {
        return p;
    }

    @PostMapping("/api/auth/login")
    public AuthResponse login(@RequestBody AuthRequest authRequest) {
        return authService.login(authRequest);
    }

    @PostMapping("/api/auth/register")
    public AuthResponse register(@RequestBody AuthRequest authRequest) {
        return authService.register(authRequest);
    }

    @GetMapping("/api/protected")
    public P getProtectedResource() {
        return p;
    }
}