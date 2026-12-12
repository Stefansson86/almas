# almas

Ett lugnt och minimalistiskt mattespel med enhörningar för Alma (7 år, årskurs 1), anpassat efter svenska läroplanen **Lgr22**.

## Innehåll enligt Lgr22 (Matematik årskurs 1)
- **Tiokompisar** – talens uppdelning upp till 10 med tioram som bildstöd
- **Plus (0–10 och 0–20)** – huvudräkning och tiotalsövergångar
- **Minus (0–10 och 0–20)** – subtraktion med konkret bildstöd
- **Dubbelt & Hälften** – dubbla tal och dela jämna tal i två lika delar
- **Mönster & Likhet** – enkla talföljder och likhetstecknets betydelse (`=`)
- **Enhörningsstallet** – samla stjärnor (sparas lokalt i webbläsaren) och lås upp fler enhörningskompisar

## Lokal utveckling
```bash
npm install
npm run dev
```

## Publicera via GitHub Pages (GitHub Actions)
Projektet har ett färdigt arbetsflöde i `.github/workflows/deploy.yml` som automatiskt bygger och publicerar spelet vid push till `main`.

1. Pusha koden till din `main`-branch på GitHub.
2. Öppna **Settings → Pages** i ditt GitHub-repository.
3. Under **Build and deployment → Source**, välj **GitHub Actions**.
4. Kör flödet (sker automatiskt vid nästa push eller manuellt under fliken **Actions**).