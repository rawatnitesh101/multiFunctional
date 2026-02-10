const axios = require('axios');

function generateFibonacci(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];

  let fib = [0, 1];
  for (let i = 2; i < n; i++) {
    fib.push(fib[i - 1] + fib[i - 2]);
  }
  return fib;
}

function filterPrimes(arr) {
  return arr.filter(num => {
    if (num < 2) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
      if (num % i === 0) return false;
    }
    return true;
  });
}

function calculateHCF(arr) {
  let result = arr[0];
  for (let i = 1; i < arr.length; i++) {
    result = gcd(result, arr[i]);
  }
  return result;
}

function gcd(a, b) {
  if (b === 0) return a;
  return gcd(b, a % b);
}

function calculateLCM(arr) {
  let result = arr[0];
  for (let i = 1; i < arr.length; i++) {
    result = (result * arr[i]) / gcd(result, arr[i]);
  }
  return result;
}

async function getAIResponse(question) {
  const apiKey = process.env.GEMINI_API_KEY;

  const response = await axios.post(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`,
    {
      contents: [{
        parts: [{
          text: `Answer in one word only: ${question}`
        }]
      }]
    }
  );

  const answer = response.data.candidates[0].content.parts[0].text;
  return answer.trim().split(/\s+/)[0];
}

module.exports = {
  generateFibonacci,
  filterPrimes,
  calculateHCF,
  calculateLCM,
  getAIResponse
};
