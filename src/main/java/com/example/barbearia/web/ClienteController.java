package com.example.barbearia.web;

import org.springframework.web.bind.annotation.*;
import java.util.*;
import com.example.barbearia.repo.ClienteRepository;
import com.example.barbearia.domain.Cliente;

@RestController @RequestMapping("/api/clientes") @CrossOrigin
public class ClienteController {
    private final ClienteRepository repo;
    public ClienteController(ClienteRepository repo) { this.repo = repo; }

    @GetMapping public List<Cliente> all(){ return repo.findAll(); }
    @PostMapping public Cliente create(@RequestBody Cliente c){ c.setId(null); return repo.save(c); }
    @DeleteMapping("/<built-in function id>") public void delete(@PathVariable Long id){ repo.deleteById(id); }
}
