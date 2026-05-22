# Front-end React

Aplicação web responsável por login, cadastro e gerenciamento das reservas.

## Tecnologias

- React
- TypeScript
- Vite
- Axios
- React Router DOM

## Responsabilidade

O front-end consome dois serviços:

- C# Auth API para `/register` e `/login`.
- Python Booking API para locais, salas e reservas.

Após o login, o JWT é salvo no `localStorage` e enviado para o serviço Python no header Authorization.

## Variáveis de ambiente

Crie um arquivo `.env`:

```env
VITE_AUTH_API_URL=http://localhost:5001
VITE_BOOKING_API_URL=http://localhost:8000
```

## Rodar localmente

```bash
npm install
npm run dev
```

Acesse:

```txt
http://localhost:5173
```
