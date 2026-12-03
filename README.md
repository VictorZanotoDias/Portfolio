# Victor Zanoto Dias — Portfolio

Personal portfolio built with **Angular** and **TypeScript**, showcasing my objective, experience, and education. Available in **Brazilian Portuguese** and **English**.

🔗 **Live site:** _coming soon_

## About

I'm a Software Engineering student at PUCPR. This project is a rewrite of my original HTML/CSS portfolio, built as a hands-on way to learn Angular: components, typed data, routing, forms, and internationalization.

## Tech stack

- [Angular](https://angular.dev/)
- TypeScript
- CSS (custom properties for theming)

## Features

- Component-based layout (header, navigation, reusable section titles, cards)
- Content driven by typed data (`interfaces` + data files), so adding an experience or course takes one object
- Responsive layout
- Contact page with form _(in progress)_
- Language switcher: pt-BR / EN _(in progress)_

## Getting started

**Prerequisites:** [Node.js](https://nodejs.org/) (LTS) and npm.

```bash
# clone the repository
git clone https://github.com/VictorZanotoDias/Portfolio.git
cd <repository-name>

# install dependencies
npm install

# start the dev server
ng serve
```

Then open `http://localhost:4200`. The app reloads automatically when you edit a file.

### Useful commands

| Command | Description |
|---|---|
| `ng serve` | Run the development server |
| `ng build` | Create a production build in `dist/` |
| `ng test` | Run unit tests |

## Project structure

```
src/
├── app/
│   ├── components/   # reusable UI pieces (header, nav, cards, ...)
│   ├── data/         # portfolio content (experiences, education)
│   ├── models/       # TypeScript interfaces
│   └── pages/        # page-level components (home, ...)
├── styles.css        # global styles and design tokens
public/
└── imagens/          # static images
```

## Adding content

To add an experience or a course, add an object to the matching array in `src/app/data/`:

```ts
{
  id: 'unique-id',
  title: 'Job title',
  place: 'Company • City',
  startDate: '2026-01-01',
  endDate: null, // null = ongoing
  description: '...',
  tags: ['Angular', 'TypeScript'],
}
```

## Contact

- GitHub: [@VictorZanotoDias](https://github.com/VictorZanotoDias)
- LinkedIn: [@VictorZanotoDias](https://www.linkedin.com/in/victorzanotodias/)
