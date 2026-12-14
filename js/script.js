'use strict';

const apiKey = 'demo-key-12345';
const apiUrl = 'https://german-language.onrender.com/vocab?level=a1&limit=5';

async function getData() {
    try {
        const response = await fetch(apiUrl, {
            headers: {
                "x-api-key": apiKey
            }
        });
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        const result = await response.json();
        console.log(result);
    } catch (error) {
        console.error(error.message);
    }
}

getData();