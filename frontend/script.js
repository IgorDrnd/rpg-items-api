
const API_URL = "http://localhost:8080";

const itemForm = document.getElementById("item-form");
const itemIdInput = document.getElementById("item-id");
const nomeInput = document.getElementById("nome");
const raridadeInput = document.getElementById("raridade");
const precoInput = document.getElementById("preco");
const nivelInput = document.getElementById("nivelMinimo");
const categoriaInput = document.getElementById("categoria");

const itemsList = document.getElementById("items-list");
const message = document.getElementById("message");
const formTitle = document.getElementById("form-title");
const saveButton = document.getElementById("save-button");
const cancelButton = document.getElementById("cancel-button");

async function request(url, options = {}) {
    const response = await fetch(url, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options.headers
        }
    });

    const text = await response.text();
    const data = text ? JSON.parse(text) : null;

    if (!response.ok) {
        const error = data?.mensagens?.join(", ")
            || data?.erro
            || data?.message
            || "Não foi possível realizar a operação.";

        throw new Error(error);
    }

    return data;
}

function showMessage(text, isError = false) {
    message.textContent = text;
    message.style.color = isError ? "#ff7777" : "#79d69b";
}

async function loadCategories() {
    try {
        const categories = await request(`${API_URL}/categorias`);

        categoriaInput.innerHTML =
            '<option value="">Selecione uma categoria</option>';

        categories.forEach(category => {
            const option = document.createElement("option");
            option.value = category.id;
            option.textContent = category.nome;
            categoriaInput.appendChild(option);
        });

    } catch (error) {
        categoriaInput.innerHTML =
            '<option value="">Erro ao carregar categorias</option>';

        showMessage(error.message, true);
    }
}

async function loadItems() {
    try {
        const items = await request(`${API_URL}/itens`);

        itemsList.innerHTML = "";

        if (items.length === 0) {
            itemsList.innerHTML = "<p>Nenhum item cadastrado.</p>";
            return;
        }

        items.forEach(item => {
            const card = document.createElement("article");
            card.className = "item-card";

            const categoryName = item.categoria?.nome || "Sem categoria";

            const title = document.createElement("h3");
            title.textContent = item.nome;

            const rarity = document.createElement("p");
            rarity.textContent = `Raridade: ${item.raridade}`;

            const price = document.createElement("p");
            price.textContent = `Preço: ${item.preco}`;

            const level = document.createElement("p");
            level.textContent = `Nível mínimo: ${item.nivelMinimo}`;

            const category = document.createElement("p");
            category.textContent = `Categoria: ${categoryName}`;

            const actions = document.createElement("div");
            actions.className = "item-actions";

            const editButton = document.createElement("button");
            editButton.textContent = "Editar";
            editButton.addEventListener("click", () => editItem(item));

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Excluir";
            deleteButton.className = "delete-button";
            deleteButton.addEventListener("click", () => deleteItem(item.id));

            actions.append(editButton, deleteButton);
            card.append(title, rarity, price, level, category, actions);

            itemsList.appendChild(card);
        });

    } catch (error) {
        itemsList.innerHTML = "<p>Não foi possível carregar os itens.</p>";
        showMessage(error.message, true);
    }
}

itemForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const id = itemIdInput.value;

    const item = {
        nome: nomeInput.value.trim(),
        raridade: raridadeInput.value,
        preco: Number(precoInput.value),
        nivelMinimo: Number(nivelInput.value),
        categoria: {
            id: Number(categoriaInput.value)
        }
    };

    try {
        if (id) {
            await request(`${API_URL}/itens/${id}`, {
                method: "PUT",
                body: JSON.stringify(item)
            });

            showMessage("Item atualizado com sucesso!");
        } else {
            await request(`${API_URL}/itens`, {
                method: "POST",
                body: JSON.stringify(item)
            });

            showMessage("Item cadastrado com sucesso!");
        }

        resetForm();
        await loadItems();

    } catch (error) {
        showMessage(error.message, true);
    }
});

function editItem(item) {
    itemIdInput.value = item.id;
    nomeInput.value = item.nome;
    raridadeInput.value = item.raridade;
    precoInput.value = item.preco;
    nivelInput.value = item.nivelMinimo;
    categoriaInput.value = item.categoria?.id || "";

    formTitle.textContent = "Editar item";
    saveButton.textContent = "Salvar alterações";
    cancelButton.hidden = false;

    window.scrollTo({ top: 0, behavior: "smooth" });
}

async function deleteItem(id) {
    const confirmed = confirm("Tem certeza que deseja excluir este item?");

    if (!confirmed) {
        return;
    }

    try {
        await request(`${API_URL}/itens/${id}`, {
            method: "DELETE"
        });

        showMessage("Item excluído com sucesso!");
        await loadItems();

    } catch (error) {
        showMessage(error.message, true);
    }
}

function resetForm() {
    itemForm.reset();
    itemIdInput.value = "";

    formTitle.textContent = "Cadastrar novo item";
    saveButton.textContent = "Cadastrar item";
    cancelButton.hidden = true;
}

cancelButton.addEventListener("click", resetForm);

async function initialize() {
    await loadCategories();
    await loadItems();
}

initialize();
