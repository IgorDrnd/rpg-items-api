# RPG Items API

API REST desenvolvida em Java com Spring Boot para gerenciamento de itens de RPG. O projeto permite cadastrar, consultar, atualizar e excluir itens, utilizando Spring Data JPA e banco de dados H2.

O projeto também possui uma interface web desenvolvida com HTML, CSS e JavaScript, que consome a API por meio de requisições HTTP.

## Tecnologias utilizadas

### Backend
- Java 22
- Spring Boot 4.1.2
- Spring Web MVC
- Spring Data JPA
- Hibernate
- H2 Database
- Maven
- Bean Validation

### Frontend
- HTML5
- CSS3
- JavaScript
- Fetch API
- Live Server (para execução local)

## Modelo de dados

O sistema possui duas entidades relacionadas: `Item` e `Categoria`.

### Entidade Item

| Atributo | Tipo | Descrição |
|---|---|---|
| id | Long | Identificador único, gerado automaticamente |
| nome | String | Nome do item |
| raridade | String | Raridade do item |
| preco | Double | Preço do item |
| nivelMinimo | Integer | Nível mínimo necessário para utilizar o item |
| categoria | Categoria | Categoria à qual o item pertence |

### Entidade Categoria

| Atributo | Tipo | Descrição |
|---|---|---|
| id | Long | Identificador único, gerado automaticamente |
| nome | String | Nome da categoria |

### Relacionamento

A entidade `Item` possui um relacionamento `@ManyToOne` com `Categoria`.

Isso significa que vários itens podem pertencer à mesma categoria. O relacionamento é implementado por meio da chave estrangeira `categoria_id` na tabela de itens.

## Funcionalidades

### API REST

A API disponibiliza operações CRUD (Create, Read, Update e Delete) para gerenciamento de itens.

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/itens` | Lista todos os itens |
| GET | `/itens/{id}` | Busca um item pelo ID |
| POST | `/itens` | Cadastra um novo item |
| PUT | `/itens/{id}` | Atualiza um item existente |
| DELETE | `/itens/{id}` | Remove um item |
| GET | `/categorias` | Lista todas as categorias |
| POST | `/categorias` | Cadastra uma nova categoria |

### Interface gráfica

A aplicação possui uma interface web que permite:

- Visualizar os itens cadastrados.
- Cadastrar novos itens.
- Editar itens existentes.
- Excluir itens, com confirmação da ação.
- Selecionar uma categoria por meio de um campo de seleção.
- Visualizar mensagens de sucesso e erro.

A comunicação entre a interface e o backend é realizada por requisições HTTP utilizando JavaScript e Fetch API.

## Como executar o projeto

### Pré-requisitos

- Java 22 ou superior.
- Git (opcional, para clonar o repositório).
- Visual Studio Code.
- Extensão Live Server para executar o frontend.

### 1. Clonar o repositório

```bash
git clone https://github.com/IgorDrnd/rpg-items-api.git
```

### 2. Acessar a pasta do projeto

```bash
cd rpg-items-api
```

### 3. Executar o backend

No terminal, na pasta raiz do projeto:

**Windows:**

```powershell
.\mvnw.cmd spring-boot:run
```

**Linux ou macOS:**

```bash
./mvnw spring-boot:run
```

A API estará disponível em:

`http://localhost:8080`

### 4. Cadastrar as categorias iniciais

Como o banco de dados é mantido em memória, é necessário cadastrar as categorias novamente sempre que a aplicação for reiniciada.

É possível cadastrar categorias utilizando o endpoint `POST /categorias`.

Exemplo de JSON:

```json
{
  "nome": "Armas"
}
```

Outras categorias utilizadas no projeto:

- Armas
- Poções
- Armaduras
- Acessórios

### 5. Executar o frontend

1. Abra a pasta `frontend` no Visual Studio Code.
2. Abra o arquivo `index.html`.
3. Clique com o botão direito no arquivo.
4. Selecione **Open with Live Server**.

A interface será aberta no navegador, normalmente em:

`http://127.0.0.1:5500/frontend/index.html`

**Importante:** mantenha o backend em execução enquanto utiliza a interface.

## Exemplos de requisições

### Cadastrar categoria (POST /categorias)

```json
{
  "nome": "Armas"
}
```

### Consultar categorias

```http
GET http://localhost:8080/categorias
```

### Cadastrar item (POST /itens)

O item deve informar o ID de uma categoria já cadastrada.

```json
{
  "nome": "Espada de Fogo",
  "raridade": "Lendária",
  "preco": 500.0,
  "nivelMinimo": 10,
  "categoria": {
    "id": 1
  }
}
```

### Consultar todos os itens

```http
GET http://localhost:8080/itens
```

A resposta inclui os dados da categoria relacionada ao item.

### Consultar item por ID

```http
GET http://localhost:8080/itens/1
```

### Atualizar item (PUT /itens/1)

```json
{
  "nome": "Espada Flamejante",
  "raridade": "Épica",
  "preco": 750.0,
  "nivelMinimo": 15,
  "categoria": {
    "id": 1
  }
}
```

### Excluir item

```http
DELETE http://localhost:8080/itens/1
```

## Validações e tratamento de erros

A API possui validações para garantir a integridade dos dados:

- Nome obrigatório.
- Raridade obrigatória.
- Preço não pode ser negativo.
- Nível mínimo deve ser igual ou superior a 1.
- Categoria obrigatória.
- A categoria informada precisa existir no banco de dados.

As requisições com dados inválidos retornam HTTP 400 com mensagens de validação.

Consultas de itens inexistentes retornam HTTP 404.

A interface também apresenta mensagens de erro e sucesso para orientar o usuário durante as operações.

## Banco de dados

O projeto utiliza o H2 Database em memória, integrado ao Spring Data JPA.

O console do banco pode ser acessado em:

`http://localhost:8080/h2-console`

Configurações de acesso:

- JDBC URL: `jdbc:h2:mem:rpgdb`
- User Name: `sa`
- Password: deixar em branco.

**Observação:** por utilizar banco em memória, os dados cadastrados são perdidos quando a aplicação é reiniciada.

## Estrutura do projeto

```text
rpg-items-api
├── frontend
│   ├── index.html
│   ├── style.css
│   └── script.js
├── src
│   ├── main
│   │   ├── java
│   │   │   └── com.igor.rpgapi
│   │   │       ├── config
│   │   │       ├── controller
│   │   │       ├── exception
│   │   │       ├── model
│   │   │       ├── repository
│   │   │       └── RpgItemsApiApplication.java
│   │   └── resources
│   │       └── application.properties
│   └── test
├── pom.xml
└── README.md
```

## Autor

**Igor Durando**

[GitHub](https://github.com/IgorDrnd)