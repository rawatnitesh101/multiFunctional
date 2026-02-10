# BFHL API

## Setup
```
npm install
npm start
```

## Endpoints

### GET /health
Returns health status

### POST /bfhl
Operations: fibonacci, prime, lcm, hcf, AI

## Examples

Fibonacci:
```json
{"fibonacci": 7}
```

Prime:
```json
{"prime": [2,4,7,9,11]}
```

LCM:
```json
{"lcm": [12,18,24]}
```

HCF:
```json
{"hcf": [24,36,60]}
```

AI:
```json
{"AI": "What is the capital of India?"}
```
