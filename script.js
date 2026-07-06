let produtoAtual = ""; let valorAtual = 0;
function abrirModal(nome, valor) {
    produtoAtual = nome; valorAtual = valor;
    document.getElementById('modal-product-title').innerText = nome;
    document.getElementById('modal-product-price').innerText = 'R$ ' + valor.toFixed(2);
    document.getElementById('payment-modal').style.display = 'block';
    alterarMetodoPagamento();
}
function fecharModal() { document.getElementById('payment-modal').style.display = 'none'; }
function alterarMetodoPagamento() {
    const metodo = document.getElementById('pay-method').value;
    const areaApi = document.getElementById('api-payment-area');
    if(metodo === 'pix') {
        areaApi.innerHTML = `<div class="api-box"><p style="color: #22c55e; font-weight: bold; margin-bottom: 10px;">⚡ Simulação de API Pix Ativa</p><div style="background-color: white; width: 130px; height: 130px; margin: 0 auto 10px auto; padding: 10px; font-size: 5rem; line-height: 110px;">📱</div><p style="font-size: 0.85rem; color: #94a3b8;">Copia e Cola: <code>api.ipconfig.automation.pix.payload.mock1029384756</code></p></div>`;
    } else {
        areaApi.innerHTML = `<div class="api-box"><p style="color: #38bdf8; font-weight: bold; margin-bottom: 15px;">💳 Simulação de Checkout de Cartão</p><div class="form-group" style="text-align: left;"><input type="text" placeholder="Número do Cartão" style="margin-bottom: 10px;"><input type="text" placeholder="Nome Impresso"></div></div>`;
    }
}
function processarPagamentoSimulado() {
    alert(`⚡ [CONEXÃO API]\n\nRequisição processada com sucesso para o produto: ${produtoAtual}`);
    fecharModal();
}
window.onclick = function(event) { if (event.target == document.getElementById('payment-modal')) fecharModal(); }
