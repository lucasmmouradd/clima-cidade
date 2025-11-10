# 🌤️ Clima em Tempo Real

Uma aplicação web moderna e responsiva para consultar o clima de qualquer cidade do mundo usando a API do OpenWeather.

## 🚀 Funcionalidades

- Busca de clima por nome da cidade
- Exibição de temperatura atual e sensação térmica
- Informações detalhadas: umidade, velocidade do vento, pressão atmosférica
- Visibilidade e horários de nascer/pôr do sol
- Interface moderna e responsiva
- Animações suaves e feedback visual

## 📋 Pré-requisitos

- Uma chave de API do OpenWeather (gratuita)
- Navegador web moderno

## 🔑 Como obter a chave da API

1. Acesse [OpenWeatherMap](https://openweathermap.org/api)
2. Crie uma conta gratuita
3. Vá em "API Keys" no seu perfil
4. Copie sua chave de API

## ⚙️ Configuração

1. Abra o arquivo `script.js`
2. Substitua `'SUA_API_KEY'` pela sua chave da API:

```javascript
const API_KEY = 'sua_chave_aqui';
```

## 📁 Estrutura do Projeto

```
CLIMA EM TEMPO REAL/
│
├── index.html      # Estrutura HTML da página
├── style.css       # Estilização e design
├── script.js       # Lógica e integração com API
└── README.md       # Este arquivo
```

## 🎯 Como Usar

1. Abra o arquivo `index.html` no seu navegador
2. Digite o nome de uma cidade no campo de busca
3. Clique em "Buscar" ou pressione Enter
4. Visualize as informações do clima!

## 🌍 Exemplos de Cidades

- São Paulo
- Rio de Janeiro
- New York
- London
- Tokyo
- Paris

## 🎨 Recursos Visuais

- Design moderno com gradientes
- Animações suaves
- Layout responsivo para mobile
- Ícones do clima em tempo real
- Feedback visual para erros

## 📱 Compatibilidade

- ✅ Chrome
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Dispositivos móveis

## 🔧 Tecnologias Utilizadas

- HTML5
- CSS3 (com animações e gradientes)
- JavaScript (ES6+)
- OpenWeatherMap API

## 📝 Notas

- A API gratuita do OpenWeather tem limite de 60 requisições por minuto
- Algumas cidades podem ter nomes duplicados (ex: várias cidades chamadas "São Paulo" em diferentes países)
- Para melhor precisão, você pode incluir o país: "São Paulo, BR"

## 🐛 Solução de Problemas

**Erro: "Cidade não encontrada"**
- Verifique se o nome da cidade está correto
- Tente usar o nome em inglês
- Adicione o código do país (ex: "São Paulo, BR")

**Erro: "Chave da API inválida"**
- Verifique se você configurou a chave corretamente no `script.js`
- Certifique-se de que a chave está ativa na sua conta OpenWeather

**Dados não aparecem**
- Verifique sua conexão com a internet
- Confirme que a chave da API está configurada
- Abra o console do navegador (F12) para ver erros detalhados

## 📄 Licença

Este projeto é de código aberto e está disponível para uso livre.

---

Desenvolvido com ❤️ para consultas de clima em tempo real

