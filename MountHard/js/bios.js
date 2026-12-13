/* BIOS Explorer: uma UEFI simulada, segura para experimentar. Nada é alterado no computador real. */
(() => {
  /* aba → [id, nome, opções (a primeira é o padrão), explicação] */
  const abas = {
    Main: [
      ['data', 'Data do sistema', ['13/12/2026'], 'Relógio mantido pela bateria CMOS.'],
      ['idioma', 'Idioma', ['English', 'Português'], 'Muda o idioma dos menus, quando disponível.'],
      ['info', 'Versão da BIOS', ['F.12'], 'Anote antes de atualizar. Atualização interrompida pode inutilizar a placa.']
    ],
    Tweaker: [
      ['xmp', 'Perfil XMP / EXPO', ['Desativado', 'Perfil 1'], 'Faz a memória rodar na velocidade anunciada no kit.'],
      ['oc', 'Multiplicador da CPU', ['Auto', 'Manual'], 'Overclock manual. Aumenta calor e consumo; exige testes de estabilidade.'],
      ['pbo', 'Limite de potência', ['Padrão', 'Ampliado', 'Econômico'], 'Controla quanto a CPU pode consumir em turbo.']
    ],
    Advanced: [
      ['virt', 'Virtualização (VT-x / SVM)', ['Desativada', 'Ativada'], 'Necessária para máquinas virtuais, WSL e emuladores.'],
      ['sata', 'Modo SATA', ['AHCI', 'RAID'], 'AHCI é o padrão. Mudar com o sistema instalado pode impedir o boot.'],
      ['rebar', 'Resizable BAR', ['Desativado', 'Ativado'], 'Permite à CPU acessar toda a VRAM de uma vez; pode melhorar jogos.'],
      ['usbleg', 'USB Legacy', ['Ativado', 'Desativado'], 'Permite usar teclado e mouse USB antes do sistema carregar.']
    ],
    Monitor: [
      ['temp', 'Temperatura da CPU', ['38 °C'], 'Na BIOS a CPU está quase ociosa. Acima de 70 °C aqui indica problema no cooler.'],
      ['fan', 'Curva da ventoinha', ['Padrão', 'Silenciosa', 'Desempenho'], 'Define a rotação conforme a temperatura.'],
      ['v12', 'Linha de 12 V', ['12,10 V'], 'Tensão da fonte. Variações acima de 5% merecem atenção.']
    ],
    Boot: [
      ['boot1', '1ª opção de boot', ['Windows Boot Manager', 'Pendrive USB', 'Rede (PXE)'], 'O primeiro dispositivo que o PC tenta iniciar. Mude para instalar um sistema.'],
      ['fast', 'Fast Boot', ['Ativado', 'Desativado'], 'Pula testes para ligar mais rápido; pode dificultar entrar na BIOS.'],
      ['csm', 'CSM (modo legado)', ['Desativado', 'Ativado'], 'Compatibilidade com sistemas antigos. Secure Boot exige CSM desativado.']
    ],
    Security: [
      ['tpm', 'TPM 2.0 (fTPM / PTT)', ['Desativado', 'Ativado'], 'Guarda chaves de criptografia. É requisito do Windows 11.'],
      ['secure', 'Secure Boot', ['Desativado', 'Ativado'], 'Só permite iniciar software com assinatura confiável.'],
      ['senha', 'Senha de administrador', ['Não definida', 'Definida'], 'Impede alterações na BIOS. Se esquecer, limpar a CMOS pode não bastar em notebooks.']
    ]
  };
  const missoes = [
    ['Faça a memória rodar na velocidade do kit', s => s.xmp === 'Perfil 1'],
    ['Prepare o PC para instalar um sistema pelo pendrive', s => s.boot1 === 'Pendrive USB'],
    ['Libere máquinas virtuais', s => s.virt === 'Ativada'],
    ['Atenda aos requisitos do Windows 11', s => s.tpm === 'Ativado' && s.secure === 'Ativado'],
    ['Deixe o PC mais silencioso', s => s.fan === 'Silenciosa']
  ];

  MH.route('bios', 'BIOS Explorer', el => {
    const itens = Object.values(abas).flat();
    const padrao = () => Object.fromEntries(itens.map(([id, , op]) => [id, op[0]]));
    let salvo = { ...padrao(), ...MH.store.get('bios', {}) };
    let atual = { ...salvo }, aba = 'Main', sel = 0;

    el.innerHTML = `${MH.head('Cabana de controle', 'BIOS', 'Explorer', 'Explore uma BIOS/UEFI simulada sem risco. Setas navegam, Enter altera, F10 salva. Clique também funciona.')}
      <div class="split">
        <div class="bios">
          <div class="bios-top"><span>MountHard UEFI Setup</span><span id="estado"></span></div>
          <div class="bios-tabs">${Object.keys(abas).map(a => `<button type="button" data-tab="${a}" aria-pressed="${a === aba}">${a}</button>`).join('')}</div>
          <div class="bios-body"><div class="bios-items" id="itens"></div><div class="bios-help" id="ajuda" aria-live="polite"></div></div>
          <div class="bios-foot"><button type="button" class="btn small" id="salvar">F10 Salvar e sair</button><button type="button" class="btn alt small" id="descartar">Descartar</button><button type="button" class="btn alt small" id="defaults">F9 Padrões</button></div>
        </div>
        <aside class="panel info-card"><h2>Missões</h2><p class="muted small-text">Valem 30 m cada e só contam depois de salvar.</p><div class="stack" style="gap:10px" id="missoes"></div></aside>
      </div>`;
    const $ = s => MH.$(s, el);

    function pintar() {
      const lista = abas[aba];
      $('#itens').innerHTML = lista.map(([id, nome], i) => `<button type="button" class="bios-item ${i === sel ? 'sel' : ''}" data-i="${i}"><span>${nome}</span><b>[${atual[id]}]</b></button>`).join('');
      const [id, nome, op, ajuda] = lista[sel];
      $('#ajuda').innerHTML = `<b>${nome}</b><p>${ajuda}</p>${op.length > 1 ? `<p>Opções: ${op.join(' · ')}</p>` : '<p><i>Somente leitura.</i></p>'}${atual[id] !== salvo[id] ? '<p style="color:var(--sun)">● Alterado, ainda não salvo.</p>' : ''}`;
      $('#estado').textContent = itens.some(([k]) => atual[k] !== salvo[k]) ? '● alterações pendentes' : 'salvo';
      $('#missoes').innerHTML = missoes.map(([t, ok], i) => `<div class="tip ${ok(salvo) ? 'good' : ''}">${ok(salvo) ? '✔' : MH.state.done['bios:' + i] ? '↺' : '○'} ${t}</div>`).join('');
    }
    function mudar() {
      const [id, , op] = abas[aba][sel];
      if (op.length < 2) return pintar();
      atual[id] = op[(op.indexOf(atual[id]) + 1) % op.length];
      if (id === 'csm' && atual.csm === 'Ativado' && atual.secure === 'Ativado') { atual.secure = 'Desativado'; MH.toast('CSM ativado desliga o Secure Boot.'); }
      if (id === 'secure' && atual.secure === 'Ativado' && atual.csm === 'Ativado') { atual.csm = 'Desativado'; MH.toast('Secure Boot exige CSM desativado.'); }
      if (id === 'sata' && atual.sata === 'RAID') MH.toast('Cuidado: num PC real, isso pode impedir o sistema de iniciar.');
      pintar();
    }
    function salvar() {
      salvo = { ...atual };
      MH.store.set('bios', salvo);
      let ganhou = false;
      missoes.forEach(([, ok], i) => { if (ok(salvo) && MH.gain(30, 'bios:' + i)) ganhou = true; });
      if (ganhou) MH.confetti(40);
      MH.toast('Configurações salvas. Reiniciando (de mentirinha)…');
      pintar();
    }
    function irPara(nome) {
      aba = nome; sel = 0;
      MH.$$('[data-tab]', el).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.tab === aba)));
      pintar();
    }
    const focar = () => $(`.bios-item[data-i="${sel}"]`)?.focus({ preventScroll: true });

    MH.tabs($('.bios-tabs'), irPara);
    $('#itens').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) { sel = Number(b.dataset.i); mudar(); focar(); } });
    $('#salvar').addEventListener('click', salvar);
    $('#descartar').addEventListener('click', () => { atual = { ...salvo }; pintar(); MH.toast('Alterações descartadas.'); });
    $('#defaults').addEventListener('click', () => { atual = padrao(); pintar(); MH.toast('Padrões carregados. Salve para valer.'); });
    MH.on(window, 'keydown', e => {
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      if (e.key === 'F10') { e.preventDefault(); return salvar(); }
      if (e.key === 'F9') { e.preventDefault(); return $('#defaults').click(); }
      // setas e Enter só dentro da BIOS, para não atrapalhar o resto da página
      if (!document.activeElement.closest('.bios') && document.activeElement !== document.body) return;
      const n = abas[aba].length, nomes = Object.keys(abas);
      if (e.key === 'ArrowDown') { sel = (sel + 1) % n; pintar(); focar(); }
      else if (e.key === 'ArrowUp') { sel = (sel - 1 + n) % n; pintar(); focar(); }
      else if (e.key === 'ArrowRight') { irPara(nomes[(nomes.indexOf(aba) + 1) % nomes.length]); focar(); }
      else if (e.key === 'ArrowLeft') { irPara(nomes[(nomes.indexOf(aba) - 1 + nomes.length) % nomes.length]); focar(); }
      else if (e.key === 'Enter' && document.activeElement === document.body) mudar();
      else return;
      e.preventDefault();
    });
    pintar();
  });
})();
