const url = 'https://api.openweathermap.org/data/2.5/weather';
const apiKey = 'f00c38e0279b7bc85480c3fe775d518c';

$(document).ready(function () {
    weatherFn('Pune');
});

async function weatherFn(cName) {
    if (!cName || cName.trim() === '') {
        alert('Please enter a city name');
        return;
    }
    
    const temp =
        `${url}?q=${cName}&appid=${apiKey}&units=metric`;
    try {
        // Hide weather info and show loader
        $('#weather-info').hide();
        $('#weather-loader').fadeIn();

        const res = await fetch(temp);
        const data = await res.json();
        
        // Add artificial delay for better UX
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        if (res.ok) {
            $('#weather-loader').fadeOut(() => {
                weatherShowFn(data);
            });
        } else {
            $('#weather-loader').fadeOut();
            alert('City not found. Please try again.');
        }
    } catch (error) {
        $('#weather-loader').fadeOut();
        console.error('Error fetching weather data:', error);
    }
}

function weatherShowFn(data) {
    $('#city-name').text(data.name);
    $('#date').text(moment().
        format('MMMM Do YYYY, h:mm:ss a'));
    $('#temperature').
        html(`${data.main.temp}°C`);
    $('#description').
        text(data.weather[0].description);
    $('#wind-speed').
        html(`Wind Speed: ${data.wind.speed} m/s`);
    $('#weather-icon').
        attr('src',
            `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`);
    $('#weather-info').fadeIn();
}