# Barbearia - Etapa 9 (Spring Boot)

Integra:
- Domínio e camadas da Etapa 6 (Cliente, Serviço, Agendamento, Login)
- Testes da Etapa 7 (MockMvc smoke tests)
- Front-end da Etapa 8 (migrado para resources/static) agora consumindo REST

## Executar
Requisitos: Java 17, Maven.
```
mvn spring-boot:run
```
Acesse:
- http://localhost:8080/index.html
- Console H2: http://localhost:8080/h2 (JDBC URL: `jdbc:h2:mem:barbearia`)

Login seed: **admin@barbearia.com / 123456**

## Endpoints
- GET/POST/DELETE `/api/clientes`
- GET/POST/DELETE `/api/servicos`
- GET/POST/DELETE `/api/agendamentos`
- POST `/api/login`

## Testes
```
mvn -q -Dtest=ApiSmokeTest test
```

## Versionamento
```
git init
git add .
git commit -m "Etapa 9: projeto Spring Boot integrado"
```
