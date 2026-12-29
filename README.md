# Next.js shop

Products, a cart and a checkout page, made with Next.js and Postgres.

## Change it

The name and words are in `lib/shop.js`. Products are in the `shop_products` table: `picture` is a file in `public/` or a full address, and `colour` goes behind it. Push, and it is live a few minutes later.

## Run it on your computer

```
npm install
DATABASE_URL=postgres://... npm run dev
```

| Variable | What it is |
|---|---|
| `DATABASE_URL` | Your Postgres database. The tables and example products are made on the first visit |

Orders are saved in `shop_orders`. **No payment is taken**: add yours in `app/actions.js`, where it says so.

## Licence

MIT. Use it for anything.
