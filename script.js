// Dados fixos apenas para apresentar as telas. Não há banco de dados.
const disciplinas = [
    { id: 1, nome: 'Algoritmos e Estruturas de Dados', professor: 'Ana Souza', creditos: 4, inscritos: 25 },
    { id: 2, nome: 'Cálculo', professor: 'Carlos Lima', creditos: 4, inscritos: 32 },
    { id: 3, nome: 'Banco de Dados', professor: 'Ana Souza', creditos: 4, inscritos: 20 },
    { id: 4, nome: 'Desenvolvimento de Interfaces Web', professor: 'Pedro Santos', creditos: 4, inscritos: 28 },
    { id: 5, nome: 'Engenharia de Software', professor: 'Mariana Alves', creditos: 4, inscritos: 18 },
    { id: 6, nome: 'Redes de Computadores', professor: 'Carlos Lima', creditos: 4, inscritos: 12 },
    { id: 7, nome: 'Inteligência Artificial', professor: 'Mariana Alves', creditos: 4, inscritos: 2 },
    { id: 8, nome: 'Segurança da Informação', professor: 'Pedro Santos', creditos: 4, inscritos: 60 }
];

const alunosExemplo = [
    { matricula: '1001', nome: 'Aluno 1', tipo: '1ª opção', turmas: [1, 3] },
    { matricula: '1002', nome: 'Aluno 2', tipo: '1ª opção', turmas: [1] },
    { matricula: '1003', nome: 'Aluno 3', tipo: 'Alternativa', turmas: [3] }
];

const escolhas = {};
const lista = document.getElementById('disciplinas');

function mostrarDisciplinas() {
    lista.innerHTML = '';
    for (const disciplina of disciplinas) {
        const linha = document.createElement('tr');
        linha.dataset.nome = disciplina.nome.toLowerCase();

        for (const valor of [disciplina.nome, disciplina.professor, disciplina.creditos, `${disciplina.inscritos}/60`]) {
            const coluna = document.createElement('td');
            coluna.textContent = valor;
            linha.appendChild(coluna);
        }

        const colunaEscolha = document.createElement('td');
        const select = document.createElement('select');
        select.className = 'form-select form-select-sm';
        select.setAttribute('aria-label', `Opção para ${disciplina.nome}`);
        select.innerHTML = '<option value="">Não selecionar</option><option value="obrigatoria">1ª opção</option><option value="optativa">Alternativa</option>';
        select.disabled = disciplina.inscritos >= 60;
        select.addEventListener('change', function () {
            escolhas[disciplina.id] = select.value;
            atualizarResumo();
        });

        colunaEscolha.appendChild(select);
        linha.appendChild(colunaEscolha);
        lista.appendChild(linha);
    }
}

function atualizarResumo() {
    const selecionadas = disciplinas.filter(d => escolhas[d.id]);
    const obrigatorias = selecionadas.filter(d => escolhas[d.id] === 'obrigatoria').length;
    const optativas = selecionadas.filter(d => escolhas[d.id] === 'optativa').length;
    const creditos = selecionadas.reduce((soma, d) => soma + d.creditos, 0);

    document.getElementById('total-obrigatorias').textContent = `${obrigatorias} / 4`;
    document.getElementById('total-optativas').textContent = `${optativas} / 2`;
    document.getElementById('total-creditos').textContent = creditos;

    const resumo = document.getElementById('resumo');
    resumo.innerHTML = '';
    if (selecionadas.length === 0) {
        const item = document.createElement('li');
        item.textContent = 'Nenhuma disciplina selecionada.';
        resumo.appendChild(item);
    }
    for (const disciplina of selecionadas) {
        const item = document.createElement('li');
        const tipo = escolhas[disciplina.id] === 'obrigatoria' ? '1ª opção' : 'Alternativa';
        item.textContent = `${disciplina.nome} — ${tipo}`;
        resumo.appendChild(item);
    }
    document.getElementById('mensagem').hidden = true;
    return { obrigatorias, optativas };
}

function abrirArea(area) {
    document.getElementById('acesso').hidden = true;
    document.getElementById('painel').hidden = false;
    document.getElementById('mensagem').hidden = true;
    for (const nome of ['aluno', 'professor', 'secretaria']) {
        document.getElementById(nome).hidden = nome !== area;
    }
    document.querySelectorAll('[data-area]').forEach(botao => {
        const ativo = botao.dataset.area === area;
        botao.classList.toggle('ativo', ativo);
        botao.setAttribute('aria-pressed', String(ativo));
    });
}

document.getElementById('form-acesso').addEventListener('submit', function (evento) {
    evento.preventDefault();
    abrirArea(document.getElementById('perfil').value);
    // Não guardar nem enviar os campos da prévia de login.
    document.getElementById('email').value = '';
    document.getElementById('senha').value = '';
});

document.querySelectorAll('[data-area]').forEach(botao => {
    botao.addEventListener('click', () => abrirArea(botao.dataset.area));
});

document.getElementById('voltar').addEventListener('click', function () {
    document.getElementById('painel').hidden = true;
    document.getElementById('acesso').hidden = false;
});

document.getElementById('busca').addEventListener('input', function () {
    const texto = this.value.trim().toLowerCase();
    lista.querySelectorAll('tr').forEach(linha => {
        linha.hidden = !linha.dataset.nome.includes(texto);
    });
});

document.getElementById('conferir').addEventListener('click', function () {
    const { obrigatorias, optativas } = atualizarResumo();
    const valido = obrigatorias === 4 && optativas <= 2;
    const mensagem = document.getElementById('mensagem');
    mensagem.className = valido ? 'alert alert-info' : 'alert alert-warning';
    mensagem.textContent = valido
        ? 'Seleção válida.'
        : 'Selecione quatro disciplinas de primeira opção e até duas alternativas.';
    mensagem.hidden = false;
});

document.getElementById('limpar').addEventListener('click', function () {
    for (const id of Object.keys(escolhas)) delete escolhas[id];
    lista.querySelectorAll('select').forEach(select => select.value = '');
    atualizarResumo();
});

function mostrarAlunos() {
    const turma = Number(document.getElementById('turma').value);
    const alunos = document.getElementById('alunos');
    alunos.innerHTML = '';
    for (const aluno of alunosExemplo.filter(a => a.turmas.includes(turma))) {
        const linha = document.createElement('tr');
        for (const valor of [aluno.matricula, aluno.nome, aluno.tipo]) {
            const coluna = document.createElement('td');
            coluna.textContent = valor;
            linha.appendChild(coluna);
        }
        alunos.appendChild(linha);
    }
}

function mostrarOfertas() {
    const tabela = document.getElementById('ofertas');
    for (const disciplina of disciplinas) {
        const linha = document.createElement('tr');
        const situacao = disciplina.inscritos >= 60 ? 'Lotada' : disciplina.inscritos < 3 ? 'Abaixo do mínimo' : 'Em inscrição';
        for (const valor of [disciplina.nome, disciplina.professor, `${disciplina.inscritos}/60`, situacao]) {
            const coluna = document.createElement('td');
            coluna.textContent = valor;
            linha.appendChild(coluna);
        }
        tabela.appendChild(linha);
    }
}

document.getElementById('turma').addEventListener('change', mostrarAlunos);
mostrarDisciplinas();
mostrarAlunos();
mostrarOfertas();
atualizarResumo();
