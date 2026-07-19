/**
 * DEVSPHERE 2026 - LOGICA JAVASCRIPT & CONSUMO VIACEP
 * Atividade 04 e 05
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- ELEMENTOS DO DOM ---
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    const registrationForm = document.getElementById('registrationForm');
    
    // Campos do Formulário
    const inputNome = document.getElementById('nome');
    const inputEmail = document.getElementById('email');
    const inputCep = document.getElementById('cep');
    const inputRua = document.getElementById('rua');
    const inputBairro = document.getElementById('bairro');
    const inputCidade = document.getElementById('cidade');
    const inputEstado = document.getElementById('estado');
    const inputMensagem = document.getElementById('mensagem');
    const cepSpinner = document.getElementById('cepSpinner');
    const submitBtn = document.getElementById('submitBtn');

    // Modal & Toast
    const successModal = document.getElementById('successModal');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const modalOkBtn = document.getElementById('modalOkBtn');
    const modalDetails = document.getElementById('modalDetails');
    const toastContainer = document.getElementById('toastContainer');

    // Estado da consulta de CEP
    let isCepValid = false;

    /* ==========================================================================
       1. MENU MOBILE REQUISITO / NAVEGAÇÃO
       ========================================================================== */
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.className = 'fa-solid fa-xmark';
            } else {
                icon.className = 'fa-solid fa-bars';
            }
        });

        // Fechar menu mobile ao clicar em um link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                if (mobileToggle.querySelector('i')) {
                    mobileToggle.querySelector('i').className = 'fa-solid fa-bars';
                }
            });
        });
    }

    /* ==========================================================================
       2. MÁSCARA E CONSUMO DA API VIACEP
       ========================================================================== */

    // Máscara de CEP enquanto o usuário digita (00000-000)
    inputCep.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, ''); // Remove não dígitos
        if (value.length > 8) value = value.slice(0, 8);

        if (value.length > 5) {
            e.target.value = value.replace(/^(\d{5})(\d)/, '$1-$2');
        } else {
            e.target.value = value;
        }

        clearFieldError(inputCep, 'err-cep');

        // Se o usuário apagar o CEP, limpa os campos de endereço
        if (value.length < 8) {
            isCepValid = false;
            clearAddressFields();
        }

        // Se tiver 8 dígitos numéricos, aciona a busca automaticamente
        if (value.length === 8) {
            fetchViaCep(value);
        }
    });

    // Evento Blur para reforçar a busca ao sair do campo
    inputCep.addEventListener('blur', () => {
        const cleanCep = inputCep.value.replace(/\D/g, '');
        if (cleanCep.length === 8 && !isCepValid) {
            fetchViaCep(cleanCep);
        } else if (cleanCep.length > 0 && cleanCep.length < 8) {
            showFieldError(inputCep, 'err-cep', 'O CEP deve conter 8 dígitos.');
        }
    });

    /**
     * Função responsável por consumir a API ViaCEP
     * URL: https://viacep.com.br/ws/{cep}/json/
     */
    async function fetchViaCep(cepDigits) {
        setLoadingCep(true);
        clearFieldError(inputCep, 'err-cep');

        try {
            const response = await fetch(`https://viacep.com.br/ws/${cepDigits}/json/`);
            
            if (!response.ok) {
                throw new Error('Falha na conexão com o serviço ViaCEP.');
            }

            const data = await response.json();

            if (data.erro) {
                showFieldError(inputCep, 'err-cep', 'CEP não encontrado. Verifique o número.');
                clearAddressFields();
                isCepValid = false;
                showToast('CEP não encontrado na base de dados.', 'error');
            } else {
                // Preenchimento dos campos de endereço retornados pela API
                inputRua.value = data.logradouro || 'Logradouro não informado';
                inputBairro.value = data.bairro || 'Bairro não informado';
                inputCidade.value = data.localidade || 'Cidade não informada';
                inputEstado.value = data.uf || '';
                
                isCepValid = true;
                showToast(`Endereço carregado: ${data.localidade}/${data.uf}`, 'success');
            }

        } catch (error) {
            console.error('Erro na requisição ViaCEP:', error);
            showFieldError(inputCep, 'err-cep', 'Erro ao consultar CEP. Tente novamente.');
            clearAddressFields();
            isCepValid = false;
            showToast('Erro de conexão ao buscar o CEP.', 'error');
        } finally {
            setLoadingCep(false);
        }
    }

    function setLoadingCep(isLoading) {
        if (isLoading) {
            cepSpinner.style.display = 'block';
            inputRua.value = 'Carregando endereço...';
            inputBairro.value = 'Carregando...';
            inputCidade.value = 'Carregando...';
            inputEstado.value = '...';
        } else {
            cepSpinner.style.display = 'none';
        }
    }

    function clearAddressFields() {
        inputRua.value = '';
        inputBairro.value = '';
        inputCidade.value = '';
        inputEstado.value = '';
    }

    /* ==========================================================================
       3. VALIDAÇÃO DO FORMULÁRIO E AÇÃO DO CTA (JS)
       ========================================================================== */
    registrationForm.addEventListener('submit', (e) => {
        e.preventDefault();

        let isValid = true;

        // Validar Nome
        const nomeVal = inputNome.value.trim();
        if (nomeVal.length < 3) {
            showFieldError(inputNome, 'err-nome', 'Por favor, insira seu nome completo.');
            isValid = false;
        } else {
            clearFieldError(inputNome, 'err-nome');
        }

        // Validar E-mail
        const emailVal = inputEmail.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailVal)) {
            showFieldError(inputEmail, 'err-email', 'Por favor, insira um e-mail válido.');
            isValid = false;
        } else {
            clearFieldError(inputEmail, 'err-email');
        }

        // Validar CEP
        const cepDigits = inputCep.value.replace(/\D/g, '');
        if (cepDigits.length !== 8) {
            showFieldError(inputCep, 'err-cep', 'Insira um CEP válido de 8 dígitos.');
            isValid = false;
        } else if (!isCepValid && inputRua.value === '') {
            showFieldError(inputCep, 'err-cep', 'Aguarde a validação do CEP antes de enviar.');
            isValid = false;
        }

        // Se houver erros, interrompe
        if (!isValid) {
            showToast('Por favor, corrija os erros destacados no formulário.', 'error');
            return;
        }

        // Efeito de envio
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> <span>Processando...</span>`;

        setTimeout(() => {
            // Monta dados no Modal
            modalDetails.innerHTML = `
                <p><strong><i class="fa-solid fa-user"></i> Nome:</strong> ${escapeHtml(nomeVal)}</p>
                <p><strong><i class="fa-solid fa-envelope"></i> E-mail:</strong> ${escapeHtml(emailVal)}</p>
                <p><strong><i class="fa-solid fa-map-pin"></i> CEP:</strong> ${inputCep.value}</p>
                <p><strong><i class="fa-solid fa-house"></i> Endereço:</strong> ${escapeHtml(inputRua.value)}, ${escapeHtml(inputBairro.value)} - ${escapeHtml(inputCidade.value)}/${escapeHtml(inputEstado.value)}</p>
            `;

            // Exibe o modal
            openModal();

            // Restaura formulário
            registrationForm.reset();
            clearAddressFields();
            isCepValid = false;
            submitBtn.disabled = false;
            submitBtn.innerHTML = `<span class="btn-text">Finalizar Inscrição Gratuita</span> <i class="fa-solid fa-paper-plane"></i>`;

            showToast('Inscrição efetuada com sucesso!', 'success');
        }, 800);
    });

    /* ==========================================================================
       4. MANIPULAÇÃO DE MODAL & TOAST
       ========================================================================== */
    function openModal() {
        successModal.classList.add('active');
    }

    function closeModal() {
        successModal.classList.remove('active');
    }

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
    if (modalOkBtn) modalOkBtn.addEventListener('click', closeModal);

    // Fechar ao clicar fora da caixa do modal
    successModal.addEventListener('click', (e) => {
        if (e.target === successModal) {
            closeModal();
        }
    });

    /**
     * Sistema de Notificações Toast
     */
    function showToast(message, type = 'info', duration = 3500) {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        let iconClass = 'fa-circle-info';
        if (type === 'success') iconClass = 'fa-circle-check';
        if (type === 'error') iconClass = 'fa-circle-exclamation';

        toast.innerHTML = `
            <i class="fa-solid ${iconClass}"></i>
            <span>${escapeHtml(message)}</span>
        `;

        toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(100%)';
            toast.style.transition = 'all 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, duration);
    }

    /* ==========================================================================
       5. FUNÇÕES AUXILIARES
       ========================================================================== */
    function showFieldError(inputEl, errorId, message) {
        inputEl.classList.add('input-error');
        const errEl = document.getElementById(errorId);
        if (errEl) {
            errEl.textContent = message;
            errEl.classList.add('active');
        }
    }

    function clearFieldError(inputEl, errorId) {
        inputEl.classList.remove('input-error');
        const errEl = document.getElementById(errorId);
        if (errEl) {
            errEl.textContent = '';
            errEl.classList.remove('active');
        }
    }

    function escapeHtml(str) {
        return str.replace(/&/g, "&amp;")
                  .replace(/</g, "&lt;")
                  .replace(/>/g, "&gt;")
                  .replace(/"/g, "&quot;")
                  .replace(/'/g, "&#039;");
    }
});
