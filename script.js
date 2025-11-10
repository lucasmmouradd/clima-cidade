// Substitua 'SUA_API_KEY' pela sua chave da API OpenWeather
const API_KEY = '40307acf02fb57a70a2e9b861ae8c808';
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

// Elementos do DOM
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const weatherCard = document.getElementById('weatherCard');
const loading = document.getElementById('loading');
const errorMessage = document.getElementById('errorMessage');

// Verificar se todos os elementos foram encontrados
if (!cityInput || !searchBtn || !weatherCard || !loading || !errorMessage) {
    console.error('Erro: Alguns elementos do DOM não foram encontrados.');
}

// Função para mostrar erro
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.add('show');
    setTimeout(() => {
        errorMessage.classList.remove('show');
    }, 5000);
}

// Função para esconder erro
function hideError() {
    errorMessage.classList.remove('show');
}

// Função para formatar temperatura
function formatTemperature(kelvin) {
    return `${Math.round(kelvin - 273.15)}°C`;
}

// Função para formatar velocidade do vento
function formatWindSpeed(ms) {
    return `${(ms * 3.6).toFixed(1)} km/h`;
}

// Função para formatar pressão
function formatPressure(hpa) {
    return `${hpa} hPa`;
}

// Função para formatar visibilidade
function formatVisibility(meters) {
    if (meters >= 1000) {
        return `${(meters / 1000).toFixed(1)} km`;
    }
    return `${meters} m`;
}

// Função para formatar hora
function formatTime(timestamp, timezone) {
    const date = new Date((timestamp + timezone) * 1000);
    const hours = date.getUTCHours().toString().padStart(2, '0');
    const minutes = date.getUTCMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
}

// Função para buscar dados do clima
async function fetchWeather(city) {
    try {
        hideError();
        loading.classList.remove('hidden');
        weatherCard.classList.add('hidden');

        const url = `${API_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&lang=pt_br`;
        console.log('Buscando clima para:', city);
        const response = await fetch(url);

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            const errorMessage = errorData.message || '';
            
            // Log detalhado para debug
            console.error('Erro na API:', {
                status: response.status,
                statusText: response.statusText,
                errorData: errorData
            });
            
            if (response.status === 404) {
                throw new Error('Cidade não encontrada. Verifique o nome e tente novamente.');
            } else if (response.status === 401) {
                const detailedMessage = errorData.message || 'Chave da API inválida';
                throw new Error(`Chave da API inválida: ${detailedMessage}. Verifique sua chave no site do OpenWeather. Novas chaves podem levar até 2 horas para serem ativadas.`);
            } else if (response.status === 429) {
                throw new Error('Muitas requisições. Aguarde alguns minutos e tente novamente.');
            } else {
                throw new Error(`Erro ao buscar dados: ${errorMessage || 'Tente novamente mais tarde.'}`);
            }
        }

        const data = await response.json();
        displayWeather(data);
    } catch (error) {
        if (error.name === 'TypeError' && error.message.includes('fetch')) {
            showError('Erro de conexão. Verifique sua internet e tente novamente.');
        } else {
            showError(error.message);
        }
        loading.classList.add('hidden');
    }
}

// Função para exibir dados do clima
function displayWeather(data) {
    loading.classList.add('hidden');
    weatherCard.classList.remove('hidden');

    // Informações básicas
    document.getElementById('cityName').textContent = data.name;
    document.getElementById('country').textContent = data.sys.country;

    // Temperatura e descrição
    document.getElementById('temperature').textContent = formatTemperature(data.main.temp);
    document.getElementById('description').textContent = data.weather[0].description;

    // Ícone do clima
    const iconCode = data.weather[0].icon;
    document.getElementById('weatherIcon').src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    document.getElementById('weatherIcon').alt = data.weather[0].description;

    // Detalhes
    document.getElementById('feelsLike').textContent = formatTemperature(data.main.feels_like);
    document.getElementById('humidity').textContent = `${data.main.humidity}%`;
    document.getElementById('windSpeed').textContent = formatWindSpeed(data.wind.speed);
    document.getElementById('pressure').textContent = formatPressure(data.main.pressure);
    
    if (data.visibility) {
        document.getElementById('visibility').textContent = formatVisibility(data.visibility);
    } else {
        document.getElementById('visibility').textContent = 'N/A';
    }

    // Nascer e pôr do sol
    const timezone = data.timezone || 0;
    document.getElementById('sunrise').textContent = formatTime(data.sys.sunrise, timezone);
    document.getElementById('sunset').textContent = formatTime(data.sys.sunset, timezone);
}

// Event listeners
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        fetchWeather(city);
    } else {
        showError('Por favor, digite o nome de uma cidade.');
    }
});

cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const city = cityInput.value.trim();
        if (city) {
            fetchWeather(city);
        } else {
            showError('Por favor, digite o nome de uma cidade.');
        }
    }
});

// Verificar se a API key foi configurada quando a página carregar
document.addEventListener('DOMContentLoaded', () => {
    if (API_KEY === 'SUA_API_KEY') {
        showError('⚠️ Por favor, configure sua chave da API OpenWeather no arquivo script.js');
    }
});

