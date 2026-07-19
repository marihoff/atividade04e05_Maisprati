# DevSphere 2026 - Landing Page Interativa 🚀

> **Atividade 04 e 05** | Desenvolvimento Web Frontend com HTML5, CSS3, JavaScript e Consumo de API ViaCEP.

---

## 📌 Sobre o Projeto

O **DevSphere 2026** é uma Landing Page moderna e responsiva projetada para a inscrição em uma imersão online em Desenvolvimento de Software e Inteligência Artificial. O projeto demonstra a aplicação de boas práticas em HTML semântico, estilização com CSS3 puro (Design System com Dark Mode e Glassmorphic UI), manipulação do DOM e integração com serviços REST utilizando JavaScript assíncrono.

---

## ✅ Checklist de Requisitos Cumpridos

- [x] **Repositório Git Configurado**: Projeto inicializado com controle de versão Git.
- [x] **Estrutura de Branches**: Branch principal (`main`) e branch de desenvolvimento (`develop`).
- [x] **Cabeçalho (Header)**: Logo da marca, links de navegação e botão rápido de inscrição.
- [x] **Descrição / Slogan**: Hero section com slogan impactante (*"Conectando o Futuro do Código & Inteligência Artificial"*).
- [x] **Chamada para Ação (CTA)**: Botão "Garantir Minha Vaga" com rolagem suave (*smooth scroll*) direcionando ao formulário.
- [x] **Área de Sobre / Contato**: Seção com informações do evento e formulário completo (Nome, E-mail, CEP, Endereço e Mensagem).
- [x] **Ação do CTA via JavaScript**: Validações em tempo real, respostas visuais, envio interativo e exibição de modal de confirmação com dados dinâmicos.
- [x] **Consumo de API (ViaCEP)**: Integração com a API [ViaCEP](https://viacep.com.br/) utilizando `fetch` para busca e auto-preenchimento automático dos campos de Logradouro, Bairro, Cidade e UF ao digitar o CEP.
- [x] **Design Harmonioso & Tipografia**: Paleta de cores moderna (Slate, Indigo `#6366f1` e Ciano `#06b6d4`), fontes `Plus Jakarta Sans` e `Space Grotesk`, efeitos de vidro, ícones e responsividade completa.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica e acessível.
- **CSS3**: Variáveis globais, Flexbox, CSS Grid, Glassmorphism e Animações.
- **JavaScript (ES6+)**: Fetch API, manipulação do DOM, Regex e eventos.
- **API ViaCEP**: `https://viacep.com.br/ws/{cep}/json/`
- **Font Awesome 6**: Ícones vetoriais modernos.
- **Google Fonts**: `Plus Jakarta Sans` e `Space Grotesk`.

---

## 🌿 Versionamento Git & Branches

Este projeto segue o fluxo de desenvolvimento com duas branches principais:

1. **`main`**: Branch de produção e código estável.
2. **`develop`**: Branch de desenvolvimento onde as novas funcionalidades são implementadas.

### Como alternar entre as branches no terminal:

```bash
# Verificar branch atual
git branch

# Alternar para a branch de desenvolvimento
git checkout develop

# Alternar para a branch principal (main)
git checkout main
```

---

## 🚀 Como Executar o Projeto

1. Clone ou baixe este repositório para o seu computador:
   ```bash
   git clone <url-do-repositorio>
   ```

2. Acesse a pasta do projeto:
   ```bash
   cd "ATIVIDADE 04 E 05"
   ```

3. Abra o arquivo `index.html` em qualquer navegador web moderno (Google Chrome, Microsoft Edge, Firefox, Brave, Safari).
   - *Dica:* Se você utiliza o VS Code, pode utilizar a extensão **Live Server** para rodar localmente com recarregamento automático.

---

## 🧪 Como Testar a Integração da API ViaCEP

1. Na Landing Page, navegue até a seção de **Inscrição Gratuita** (ou clique no botão **Garantir Minha Vaga**).
2. Digite um CEP válido no campo **CEP** (ex: `01001-000` para a Praça da Sé em São Paulo ou `20040-007` para o Rio de Janeiro).
3. Observe que:
   - Um indicador visual de carregamento (spinner) será ativado.
   - Os campos **Rua/Logradouro**, **Bairro**, **Cidade** e **UF** serão preenchidos automaticamente.
   - Uma notificação Toast de sucesso será exibida.
4. Caso tente digitar um CEP inexistente ou incompleto, o sistema exibirá uma mensagem de erro apropriada.

---

## 📄 Licença

Este projeto foi desenvolvido para fins educacionais referentes às **Atividades 04 e 05**.
