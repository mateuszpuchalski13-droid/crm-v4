# CRM OZE MVP

Pierwsza wersja CRM dla firmy OZE: leady, inwestycje, montaże, checklisty realizacji, płatności, dotacje i dashboard.

## Lokalnie

```bash
npm install
cp .env.example .env
# uzupełnij DATABASE_URL w .env
npx prisma migrate dev
npm run prisma:seed
npm run dev
```

## Vercel / produkcja

W Vercel ustaw zmienną środowiskową:

```bash
DATABASE_URL=postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public
```

Następnie uruchom migracje dla produkcyjnej bazy:

```bash
npx prisma migrate deploy
```

Strony korzystające z bazy (`/dashboard`, `/leads`, `/projects`, `/installations`) są ustawione jako dynamiczne (`force-dynamic`), więc build nie próbuje odpytywać PostgreSQL w czasie statycznego eksportu.

## Skrypty

```bash
npm run build
npm run start
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
```
