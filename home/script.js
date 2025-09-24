import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import { getDatabase, ref, push, get, child } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-database.js";

// Configuração Firebase com suas credenciais
const firebaseConfig = {
    apiKey: "AIzaSyA5WxwdSMRwX3yDhj5d9xC0iC73CtrIIas",
    authDomain: "projete21.firebaseapp.com",
    databaseURL: "https://projete21-default-rtdb.firebaseio.com",
    projectId: "projete21",
    storageBucket: "projete21.firebasestorage.app",
    messagingSenderId: "1057782656450",
    appId: "1:1057782656450:web:2cceac74cba0d7ebf67a5b"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// Elementos HTML
const empresaSelect = document.getElementById("empresa-select");
const cargoSelect = document.getElementById("cargo-select");
const tarefaInput = document.getElementById("Tarefa");
const dataInput = document.getElementById("Data");
const statusInput = document.getElementById("Status");
const tarefasList = document.getElementById("tarefasList");

// Função para adicionar tarefa
window.botao = function() {
    const empresa = empresaSelect.value;
    const cargo = cargoSelect.value;
    const tarefa = tarefaInput.value.trim();
    const data = dataInput.value.trim();
    const status = statusInput.value.trim();

    if (!empresa || !cargo || !tarefa || !data || !status) {
        alert("Preencha todos os campos!");
        return;
    }

    const tarefasRef = ref(db, `tarefas/${empresa}`);
    push(tarefasRef, {
        funcionario: cargo,
        tarefa: tarefa,
        data: data,
        status: status
    })
    .then(() => {
        alert("Tarefa cadastrada com sucesso!");
        tarefaInput.value = '';
        dataInput.value = '';
        statusInput.value = '';
        carregarTarefas();
    })
    .catch((error) => console.error("Erro ao salvar tarefa:", error));
}

// Função para carregar tarefas
function carregarTarefas() {
    const dbRef = ref(db);
    get(child(dbRef, 'tarefas'))
        .then(snapshot => {
            tarefasList.innerHTML = '';
            if (snapshot.exists()) {
                const setores = snapshot.val();
                for (let setor in setores) {
                    for (let key in setores[setor]) {
                        const t = setores[setor][key];
                        const li = document.createElement('li');
                        li.textContent = `[${setor}] ${t.funcionario} - ${t.tarefa} - ${t.data} - ${t.status}`;
                        tarefasList.appendChild(li);
                    }
                }
            } else {
                tarefasList.innerHTML = '<li>Nenhuma tarefa cadastrada.</li>';
            }
        })
        .catch(error => console.error("Erro ao carregar tarefas:", error));
}

// Carrega tarefas ao abrir a página
carregarTarefas();

// Atualiza lista a cada 5 segundos
setInterval(carregarTarefas, 5000);
