package com.example.barbearia.web;

import org.springframework.web.bind.annotation.*;
import java.util.Map;
import com.example.barbearia.service.LoginService;

@RestController @RequestMapping("/api") @CrossOrigin
public class LoginController {
    private final LoginService loginService;
    public LoginController(LoginService loginService){ this.loginService = loginService; }

    @PostMapping("/login")
    public Map<String,Object> login(@RequestBody Map<String,String> body){
        boolean ok = loginService.login(body.getOrDefault("email",""), body.getOrDefault("senha",""));
        return Map.of("ok", ok);
    }
}
