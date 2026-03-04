# Desafio de Projeto DIO: Docker e Apache

Projeto desenvolvido como parte do bootcamp **Deal - Spring Boot e Angular (17+)** da [DIO](https://www.dio.me/).

## Objetivo do Desafio
Criar um arquivo `docker-compose.yml` para levantar um servidor Apache (httpd) e hospedar uma aplicação Web customizada (HTML, CSS e JS) mapeada via volumes.

## Tecnologias Utilizadas
- Docker & Docker Compose
- Servidor Apache (`httpd:latest`)
- HTML, CSS e JavaScript

## Como executar o projeto

1. Certifique-se de ter o Docker e o Docker Compose instalados.
2. Clone este repositório:
   ```bash
   git clone https://github.com/ruan-gouveia/dio-docker-apache.git
   ```
3. Acesse a pasta do projeto e suba o container:
   ```bash
   cd dio-docker-apache
   docker-compose up -d
   ```
4. Acesse no navegador: http://localhost:8080

## Como parar o projeto

Para encerrar a execução do container e liberar os recursos da sua máquina, certifique-se de estar na raiz do projeto e execute o comando abaixo no seu terminal:

```bash
docker-compose down
```
---
