package com.example.barbearia.service;

import org.springframework.stereotype.Service;
import com.example.barbearia.repo.UsuarioRepository;
import com.example.barbearia.domain.Usuario;

@Service
public class LoginService {
    private final UsuarioRepository repo;
    public LoginService(UsuarioRepository repo) { this.repo = repo; }

    public boolean login(String email, String senha) {
        return repo.findByEmail(email)
            .map(u -> u.getSenhaHash().equals(Integer.toHexString(senha.hashCode())))
            .orElse(false);
    }
}
