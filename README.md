# Personal website of Théo Libert

I built this site during the Web Technologies course at ECAM (3BE). It has my CV, a blog, a portfolio and a to-do list. The content is stored in PostgreSQL and I can edit it from the site once I am logged in as admin.

## Stack

- Next.js 16 with the App Router (server components and server actions)
- Tailwind CSS 4 for the style, with a dark mode
- Drizzle ORM and PostgreSQL 18
- Docker Compose to run the site, the database and Adminer

## Run it with Docker

```bash
cp .env.example .env
```

Open `.env`, replace every `change_me` and put your email address in `ADMIN_LOGIN`. The password appears twice, in `POSTGRES_PASSWORD` and in `DATABASE_URL`: use the same value in both.

```bash
docker compose up --build
```

The site is on http://localhost:3000 and Adminer on http://localhost:8080. When the `web` container starts, it runs `drizzle-kit push` to create the tables, then it starts Next.js.

## Admin account

Go to `/register` and create an account with the email you put in `ADMIN_LOGIN`. Only this account can add, edit or delete content. Any other account can log in but sees the site like a visitor.

Passwords are hashed with bcrypt. The session is a cookie signed with `SECRET`.

## Run it for development

```bash
docker compose up -d db
npm install
npx drizzle-kit push
npm run dev
```

## Pages

| Page                      | Address                                  | Admin only |
| ------------------------- | ---------------------------------------- | ---------- |
| Home                      | `/`                                      |            |
| CV                        | `/cv`                                    |            |
| Edit the CV               | `/cv/edit`                               | yes        |
| Blog                      | `/blog`, `/blog/[id]`                    |            |
| New post, edit post       | `/blog/new`, `/blog/edit/[id]`           | yes        |
| Portfolio                 | `/portfolio`                             |            |
| New project, edit project | `/portfolio/new`, `/portfolio/edit/[id]` | yes        |
| To-do list                | `/todo`                                  | yes        |
| Login, register           | `/login`, `/register`                    |            |

## Folders

- `app/`: one folder per page
- `components/`: the components shared by the pages (card, button, form fields, navbar, footer)
- `lib/`: the server functions that read and write the database
- `db/`: the Drizzle schema and the database connection
