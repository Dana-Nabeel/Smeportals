# Portals (practice clone)

A front-end clone of the Portals agency website: 19 responsive pages for its services, projects, clients and contact form.

![Home page](docs/screenshots/home.jpg)

> This is an unofficial practice project. It is not connected to Portals. The name, logo, images, texts and client logos belong to their owners.

## Features

- Cards and shared sections are built with JavaScript from one data file, so a change in one place updates every page
- Moving strip of client logos and a testimonials carousel
- Counters that start when you scroll to them
- Contact form that checks the required fields and marks the empty ones
- Nine project pages, each suggesting three other projects
- Works on phones, tablets and desktops

| Projects | Marketing services | Mobile |
|---|---|---|
| ![Projects page](docs/screenshots/projects.jpg) | ![Marketing page](docs/screenshots/marketing.jpg) | ![Home page on a phone](docs/screenshots/mobile.jpg) |

## Built with

HTML, CSS, JavaScript, Bootstrap 5, jQuery, Owl Carousel and Font Awesome.

## Run it locally

There is nothing to install. Open `home.html` in a browser.

## Structure

```
*.html          Pages (start from home.html)
js/data.js      Content: projects, services, clients, testimonials, contact details
js/sections.js  Sections shared between pages: contact form, counters, project page and more
js/cards.js     Card templates
js/script.js    Counters, carousels and the contact form
css/style.css   Styles
images/         Logo, photos and icons
```

To add a project, add it to `projects` in `js/data.js`, then copy any project page and give it the name you wrote in `link`.

## Notes

- There is no server behind the contact form. Nothing you type is sent or saved.

© 2026 Developer Dana Nabeel Salem
