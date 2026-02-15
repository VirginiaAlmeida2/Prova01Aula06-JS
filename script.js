let tarefas = [];

const adicionarTarefa = function(tarefa) {
    if (tarefa && tarefa.trim() !== "") {
        tarefas.push({
            descricao: tarefa.trim(),
            concluida: false,
            id: Date.now()
        });
        console.log(`✅ Tarefa "${tarefa}" adicionada com sucesso!`);
        return true;
    } else {
        console.log("❌ A tarefa não pode estar vazia!");
        return false;
    }
};

const listarTarefas = () => {
    if (tarefas.length === 0) {
        console.log("📝 Sua lista de tarefas está vazia!");
        return;
    }
    
    console.log("\n=== LISTA DE TAREFAS ===");
    tarefas.forEach((tarefa, index) => {
        const status = tarefa.concluida ? "✔️" : "⭕";
        console.log(`${index + 1}. ${status} ${tarefa.descricao}`);
    });
    console.log("========================\n");
};

const executarOperacao = (operacao, ...params) => {
    if (typeof operacao === 'function') {
        return operacao(...params);
    } else {
        console.log("❌ Operação inválida!");
        return false;
    }
};


const removerTarefa = (indice) => {
    if (indice >= 0 && indice < tarefas.length) {
        const tarefaRemovida = tarefas.splice(indice, 1)[0];
        console.log(`🗑️ Tarefa "${tarefaRemovida.descricao}" removida com sucesso!`);
        return true;
    } else {
        console.log("❌ Índice inválido!");
        return false;
    }
};

const atualizarTarefa = (indice, novaDescricao) => {
    if (indice >= 0 && indice < tarefas.length && novaDescricao && novaDescricao.trim() !== "") {
        const tarefaAntiga = tarefas[indice].descricao;
        tarefas[indice].descricao = novaDescricao.trim();
        console.log(`✏️ Tarefa atualizada: "${tarefaAntiga}" → "${novaDescricao.trim()}"`);
        return true;
    } else {
        console.log("❌ Índice inválido ou descrição vazia!");
        return false;
    }
};

const concluirTarefa = (indice) => {
    if (indice >= 0 && indice < tarefas.length) {
        tarefas[indice].concluida = !tarefas[indice].concluida;
        const status = tarefas[indice].concluida ? "concluída" : "não concluída";
        console.log(`✅ Tarefa "${tarefas[indice].descricao}" marcada como ${status}!`);
        return true;
    } else {
        console.log("❌ Índice inválido!");
        return false;
    }
};

const gerenciarTarefas = () => {
    console.log("Bem-vindo ao Gerenciador de Tarefas! 🚀");
    
    let continuar = true;
    
    while (continuar) {
        console.log("\n=== MENU ===");
        console.log("1. Adicionar tarefa");
        console.log("2. Listar tarefas");
        console.log("3. Remover tarefa");
        console.log("4. Atualizar tarefa");
        console.log("5. Concluir/Desfazer conclusão de tarefa");
        console.log("6. Sair");
        console.log("============");
        
        let opcao = prompt("Escolha uma das opções:\n1. Adicionar Tarefa\n2. Listar Tarefas\n3. Remover Tarefa\n4. Atualizar Tarefa\n5. Concluir/Desfazer conclusão de tarefa\n6. Sair");
        
        switch (opcao) {
            case "1":
                let novaTarefa = prompt("Digite a descrição da nova tarefa: ");
                executarOperacao(adicionarTarefa, novaTarefa);
                break;
                
            case "2":
                executarOperacao(listarTarefas);
                break;
                
            case "3":
                if (tarefas.length === 0) {
                    console.log("📝 Nenhuma tarefa para remover!");
                    break;
                }
                listarTarefas();
                let indiceRemover = parseInt(prompt("Digite o número da tarefa a ser removida: ")) - 1;
                executarOperacao(removerTarefa, indiceRemover);
                break;
                
            case "4":
                if (tarefas.length === 0) {
                    console.log("📝 Nenhuma tarefa para atualizar!");
                    break;
                }
                listarTarefas();
                let indiceAtualizar = parseInt(prompt("Digite o número da tarefa a ser atualizada: ")) - 1;
                let novaDescricao = prompt("Digite a nova descrição: ");
                executarOperacao(atualizarTarefa, indiceAtualizar, novaDescricao);
                break;
                
            case "5":
                if (tarefas.length === 0) {
                    console.log("📝 Nenhuma tarefa para concluir!");
                    break;
                }
                listarTarefas();
                let indiceConcluir = parseInt(prompt("Digite o número da tarefa para marcar como concluída/não concluída: ")) - 1;
                executarOperacao(concluirTarefa, indiceConcluir);
                break;
                
            case "6":
                console.log("👋 Obrigado por usar o Gerenciador de Tarefas!");
                continuar = false;
                break;
                
            default:
                console.log("❌ Opção inválida! Tente novamente.");
        }
    }
};
gerenciarTarefas();