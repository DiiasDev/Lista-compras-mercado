class Itens {
    constructor() {
        const listaSalva = localStorage.getItem("lista");
        this.listaDeCompras = listaSalva ? JSON.parse(listaSalva) : [];
        this.openModal();
        this.adicionaItemLista();
        this.limpaItensLista();
        this.exibeItensLista()
    }

    openModal() {
        const modal = document.getElementById("modal-item")
        const btn = document.getElementById("adicionar-item")
        const closeBtn = document.getElementById("closeModal");

        btn.onclick = () => {
            modal.style.display = "flex"
        }

        closeBtn.onclick = () => {
            modal.style.display = "none"
        }

        window.onclick = (event) => {
            if (event.target === modal) {
                modal.style.display = "none"
            }
        }
    }

    showAlert(message, duration = 2000) {
        let alertDiv = document.getElementById("custom-alert");
        if (!alertDiv) {
            alertDiv = document.createElement("div");
            alertDiv.id = "custom-alert";
            alertDiv.innerHTML = `
                <span class="alert-message"></span>
                <div class="alert-progress"></div>
            `;
            document.body.appendChild(alertDiv);
        }
        alertDiv.querySelector(".alert-message").textContent = message;
        alertDiv.classList.add("show");
        const progress = alertDiv.querySelector(".alert-progress");
        progress.style.transition = "none";
        progress.style.width = "100%";
        setTimeout(() => {
            progress.style.transition = `width ${duration}ms linear`;
            progress.style.width = "0%";
        }, 10);

        clearTimeout(this._alertTimeout);
        this._alertTimeout = setTimeout(() => {
            alertDiv.classList.remove("show");
        }, duration);
    }

    adicionaItemLista() {
        try {
            const btn = document.getElementById("adiciona")

            btn.onclick = () => {
                const inputItem = document.getElementById("item")
                const inputQuantidade = document.getElementById("quantidade")

                const item = inputItem.value
                const quantidade = inputQuantidade.value

                if (!item || !quantidade) {
                    this.showAlert("Item Não foi preenchido", 2000);
                    return
                }

                const itemAtualizado = {
                    item: item,
                    quantidade: quantidade,
                    pego: false // novo campo para o checkbox
                }

                if (this.listaDeCompras.some(obj => obj.item.toLowerCase() === itemAtualizado.item.toLowerCase())) {
                    this.showAlert("Item já está cadastrado na lista", 2000)
                    return
                }
                this.listaDeCompras.push(itemAtualizado)

                localStorage.setItem("lista", JSON.stringify(this.listaDeCompras))
                this.showAlert("Item adicionado a lista", 2000);

                inputItem.value = "";
                inputQuantidade.value = ""

                console.log("Lista atualizada: ", this.listaDeCompras)
                this.exibeItensLista()
            }

        } catch (error) {
            console.error("Erro ao adicionar item a lista", error)
        }
    }

    limpaItensLista() {
        try {
            const btn = document.getElementById("limpar-lista");

            btn.onclick = () => {
                this.listaDeCompras = []
                localStorage.setItem("lista", JSON.stringify(this.listaDeCompras))
                this.showAlert("A lista de compras foi limpa com sucesso!", 2000);
                console.log("Lista atualizada: ", this.listaDeCompras)
                this.exibeItensLista()
            }

        } catch (error) {
            console.error("Erro ao remover item da lista");
        }
    }

    exibeItensLista() {
        try {
            const table = document.querySelector(".table");
            const divMensagem = document.getElementById("divMensagem");

            table.innerHTML = "";
            table.classList.add("lista");

            const listaLocal = JSON.parse(localStorage.getItem("lista"))

            if (!listaLocal.length) {
                divMensagem.innerHTML = `Lista Vazia, adicione um item a lista.`;
                table.innerHTML = "";
                return;
            } else {
                divMensagem.innerHTML = "";
            }

            // Cabeçalho com coluna extra "Pegou?"
            const thead = document.createElement("thead");
            const trHead = document.createElement("tr");
            ["Pegou?", "Item", "Quantidade", "Excluir"].forEach(titulo => {
                const th = document.createElement("th");
                th.textContent = titulo;
                trHead.appendChild(th);
            });
            thead.appendChild(trHead);
            table.appendChild(thead);

            const tb = document.createElement("tbody");

            listaLocal.forEach(({ item, quantidade, pego }, index) => {
                const tr = document.createElement("tr");

                // Checkbox "Pegou?"
                const tdCheck = document.createElement("td");
                const check = document.createElement("input");
                check.type = "checkbox";
                check.checked = !!pego;
                check.onclick = () => {
                    this.listaDeCompras[index].pego = check.checked;
                    localStorage.setItem("lista", JSON.stringify(this.listaDeCompras));
                    // Opcional: pode adicionar uma classe para riscar o texto
                    this.exibeItensLista();
                };
                tdCheck.appendChild(check);
                tr.appendChild(tdCheck);

                const tdItem = document.createElement("td");
                tdItem.textContent = item;
                if (pego) tdItem.style.textDecoration = "line-through";
                tr.appendChild(tdItem);

                const tdQuantidade = document.createElement("td");
                tdQuantidade.textContent = quantidade;
                if (pego) tdQuantidade.style.textDecoration = "line-through";
                tr.appendChild(tdQuantidade);

                const tdExcluir = document.createElement("td");
                const btnExcluir = document.createElement("button");
                btnExcluir.textContent = "Excluir";
                btnExcluir.className = "btn-excluir";
                btnExcluir.onclick = () => {
                    this.listaDeCompras.splice(index, 1);
                    localStorage.setItem("lista", JSON.stringify(this.listaDeCompras));
                    this.exibeItensLista();
                };
                tdExcluir.appendChild(btnExcluir);
                tr.appendChild(tdExcluir);

                tb.appendChild(tr);
            });

            table.appendChild(tb);
        } catch (error) {
            console.error("erro ao exibir itens a lista");
        }
    }
}

export default Itens