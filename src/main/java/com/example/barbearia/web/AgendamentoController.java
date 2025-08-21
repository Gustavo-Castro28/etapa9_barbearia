package com.example.barbearia.web;

import org.springframework.web.bind.annotation.*;
import java.util.*;
import com.example.barbearia.repo.AgendamentoRepository;
import com.example.barbearia.domain.Agendamento;

@RestController @RequestMapping("/api/agendamentos") @CrossOrigin
public class AgendamentoController {
    private final AgendamentoRepository repo;
    public AgendamentoController(AgendamentoRepository repo) { this.repo = repo; }

    @GetMapping public List<Agendamento> all(){ return repo.findAll(); }
    @PostMapping public Agendamento create(@RequestBody Agendamento a){ a.setId(null); return repo.save(a); }
    @DeleteMapping("/<built-in function id>") public void delete(@PathVariable Long id){ repo.deleteById(id); }
}
