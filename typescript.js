// Consulta de Idade
// Trabalho Prático 
// UNISUAM - ADS0101N

const form = document.getElementById('form-consulta');
const inputNome = document.getElementById('input-nome');
const btnConsultar = document.getElementById('btn-consultar');
const areaResultado = document.getElementById('area-resultado');
const areaErro = document.getElementById('area-erro');

form.addEventListener('submit', function (evento) {
  evento.preventDefault();

  const nome = inputNome.value.trim();

  if (nome === '') {
    mostrarErro('Digite um nome antes de consultar.');
    return;
  }

  consultarIdade(nome);
});

function consultarIdade(nome) {
  esconderErro();
  ativarCarregamento(true);

  const url = `https://api.agify.io/?name=${encodeURIComponent(nome)}`;

  fetch(url)
    .then(function (resposta) {
      if (!resposta.ok) {
        throw new Error('Não foi possível consultar a API. Tente novamente.');
      }
      return resposta.json();
    })
    .then(function (dados) {
      exibirResultado(dados);
    })
    .catch(function (erro) {
      mostrarErro(erro.message);
    })
    .finally(function () {
      ativarCarregamento(false);
    });
}

function exibirResultado(dados) {
  const { name, age, count } = dados;

  if (age === null || age === undefined) {
    areaResultado.innerHTML = `
      <p class="resultado__vazio">
        Não foi encontrada uma estimativa de idade para "${escapeHtml(name)}".
      </p>
    `;
    return;
  }

  areaResultado.innerHTML = `
    <div class="resultado__bloco">
      <span class="resultado__idade">${age}</span>
      <div class="resultado__detalhes">
        <span class="resultado__nome">${escapeHtml(name)}</span>
        <span class="resultado__meta">baseado em ${count.toLocaleString('pt-BR')} registros</span>
      </div>
    </div>
  `;
}

function mostrarErro(mensagem) {
  areaErro.textContent = mensagem;
  areaErro.hidden = false;
}

function esconderErro() {
  areaErro.hidden = true;
  areaErro.textContent = '';
}

function ativarCarregamento(carregando) {
  btnConsultar.disabled = carregando;
  btnConsultar.textContent = carregando ? 'Consultando...' : 'Consultar';
}

function escapeHtml(texto) {
  const div = document.createElement('div');
  div.textContent = texto;
  return div.innerHTML;
}