# 🛍️ Catálogo Fashion Store - Mobile App

Este é o projeto final (Entregável 3) da disciplina de **Mobile Development**. 
Trata-se de um aplicativo mobile responsivo que simula um e-commerce de moda, consumindo dados reais de uma API.

## 📱 O Desafio
Desenvolver uma aplicação em React Native utilizando Expo, com foco em:
- Listagem de produtos por categoria.
- Navegação entre telas (Stack e Tabs).
- Consumo de API REST (DummyJSON).
- Autenticação local de usuário.

## ✨ Funcionalidades Implementadas

1. **Tela de Login Turbinada:**
   - Validação de email e senha.
   - Design moderno com banner e card sobreposto.
   - Armazenamento de sessão com `AsyncStorage` (o usuário continua logado ao fechar o app).

2. **Catálogo de Produtos:**
   - **Navegação por Abas:** Separação clara entre produtos MASCULINOS e FEMININOS.
   - **Temas Dinâmicos:** O app muda de cor (Azul/Rosa) dependendo da aba selecionada.
   - **Filtros de Categoria:** Chips deslizáveis para filtrar por Sapatos, Bolsas, Relógios, etc.
   - **Consumo de API:** Dados carregados via Axios da API `dummyjson.com`.

3. **Detalhes do Produto:**
   - Exibição da imagem ampliada.
   - Preço, desconto, avaliação e descrição completa.
   - Navegação passando o ID do produto via parâmetro.

## 🛠️ Tecnologias Utilizadas

- **React Native** (Expo SDK 52)
- **TypeScript** (Tipagem estática)
- **Expo Router** (Navegação baseada em arquivos)
- **Axios** (Requisições HTTP)
- **AsyncStorage** (Banco de dados local)

## 🚀 Como rodar o projeto

1. Clone este repositório.
2. Instale as dependências:
   npm install
3. Inicie o servidor:
   npx expo start
4. Escaneie o QR Code com o aplicativo **Expo Go** no seu celular.

---
Desenvolvido com 💙 para a entrega acadêmica.