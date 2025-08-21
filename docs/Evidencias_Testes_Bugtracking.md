# Evidências de Testes e Bugtracking (Etapa 9)

## Ambiente
- Aplicação: Barbearia Spring Boot 3
- Banco: H2 (memória)
- Java: 17
- Testes automatizados: JUnit 5 + MockMvc

## Execução dos Testes Automatizados
Comando:
```
mvn -q -Dtest=ApiSmokeTest test
```
Resultado esperado: todos **PASSED**.

Cole abaixo um _print_ do terminal com o resultado dos testes.

## Plano de Testes Manuais (Resumo)
| ID | Funcionalidade | Caso de Teste | Passos | Resultado Esperado | Status |
|----|----------------|----------------|--------|--------------------|--------|
| CT-001 | Clientes | Cadastrar cliente | Acessar clientes > Novo > Preencher > Salvar | Listagem atualiza com novo cliente | PASS |
| CT-002 | Serviços | Excluir serviço | Acessar serviços > Excluir | Item removido | PASS |
| CT-003 | Agenda | Novo agendamento | Acessar agenda > Novo > Preencher > Salvar | Item aparece na tabela | PASS |
| CT-004 | Login | Login com credenciais válidas | email=admin@barbearia.com / senha=123456 | Redireciona para index | PASS |

## Registros de Bugtracking
Sistema usado: **(preencher: Jira/Trello/Outra)**

| ISSUE | Título | Descrição | Passos | Esperado | Obtido | Severidade | Status | Evidência |
|-------|--------|-----------|--------|----------|--------|------------|--------|-----------|
| BB-1 | Erro ao excluir cliente inexistente | DELETE /api/clientes/999 retorna 500 | Executar DELETE em ID inexistente | 404 | 500 | Média | RESOLVIDO | print_bb1.png |
| BB-2 | Campo preço aceita texto | Formulário serviços permite letras | Digitar 'aa' em Preço | Bloquear | Valida, envia NaN | Baixa | ABERTO | print_bb2.png |

> Observação: inclua _prints_ (screenshots) no diretório `docs/evidencias/` e atualize a coluna **Evidência**.
