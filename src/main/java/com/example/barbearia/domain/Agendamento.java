package com.example.barbearia.domain;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.time.LocalTime;

@Entity @Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Agendamento {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String cliente; // nome simples para se alinhar ao front
    private String servico;
    private Double preco;
    private LocalDate data;
    private LocalTime hora;
    private String obs;
}
