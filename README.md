# Shopify ZIP Price Demo

A Shopify product page extension that calculates location-based pricing based on ZIP code.

## Features

- ZIP code input field on product page
- Dynamic pricing based on ZIP code
- Backend API built with Node.js and Express
- Public deployment using Render
- Integrated with Shopify development store

## Test ZIP Codes

| ZIP Code | Price |
|----------|-------|
| 75028 | $1,499 |
| 10001 | $1,699 |
| 90210 | $1,799 |

## Tech Stack

- Shopify
- Node.js
- Express.js
- Render
- GitHub

## API Endpoint

POST `/check-price`

Request:

```json
{
  "zipCode": "75028",
  "productId": "123",
  "variantId": "456"
}
```

Response:

```json
{
  "price": 1499,
  "formattedPrice": "$1,499"
}
```
