package jar.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import jar.dto.P;

@RestController
public class Index {

    @Autowired
    private P p;

    @GetMapping("/")
    public P m() {
        return p;
    }
}