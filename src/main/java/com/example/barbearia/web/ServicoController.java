package com.example.barbearia.web;

import org.springframework.web.bind.annotation.*;
import java.util.*;
import com.example.barbearia.repo.ServicoRepository;
import com.example.barbearia.domain.Servico;

@RestController @RequestMapping("/api/servicos") @CrossOrigin
public class ServicoController {
    private final ServicoRepository repo;
    public ServicoController(ServicoRepository repo) { this.repo = repo; }

    @GetMapping public List<Servico> all(){ return repo.findAll(); }
    @PostMapping public Servico create(@RequestBody Servico s){ s.setId(null); return repo.save(s); }
    @DeleteMapping("/<built-in function id>") public void delete(@PathVariable Long id){ repo.deleteById(id); }
}
