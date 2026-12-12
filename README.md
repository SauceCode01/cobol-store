# Hallownest Goods

A small Hollow Knight merch store with a COBOL backend and a Next.js frontend.


## Requirements

- GNU Make
- Docker

## Run

- Clone the repository. 
- Open your terminal within the repository directory. 
- run `make dev` in the terminal.
- open http://localhost:3000 in your preferred browser. 

## Features

- Home page with a hero, a product grid with hover effects, and Quick add.
- Item page with an image zoom, stock status, a quantity stepper and Add to cart.
- Cart page with an order summary and a simulated checkout that reduces stock.
- Skeleton loading states and smooth page transitions.

## Structure

- `backend/`: `store.cob` holds all data and logic, `server.js` is the Express wrapper.
- `frontend/src/features/<feature>/`: each feature's pages, API calls and hooks.
