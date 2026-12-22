# 🎃🦃🎄 Holiday Countdown Hub

A themed countdown site that tracks the days, hours, minutes, and seconds until major holidays. 

![License](https://img.shields.io/badge/license-MIT-blue)
![Last commit](https://img.shields.io/github/last-commit/30dte/Holiday-Countdown-Hub)



## Table of Contents
- [Features](#features)
- [Screenshots](#screenshots)
- [Project Structure](#project-structure)
- [Customizing](#customizing)
- [Tech Stack](#tech-stack)
- [Roadmap](#roadmap)
- [Credits](#credits)

## Features
- Live countdown timers for Halloween, Thanksgiving, and Christmas
- A separate themed page and background photo for each holiday
- Updates every second in the browser with no server needed
- A contact page

## Screenshots

| Halloween | Thanksgiving | Christmas |
| :---: | :---: | :---: |
| ![Halloween countdown with a purple and orange gradient](screenshots/halloween.png) | ![Thanksgiving countdown with an amber gradient](screenshots/thanksgiving.png) | ![Christmas countdown with a green and red gradient](screenshots/christmas.png) |

## Project Structure

```
Holiday-Countdown-Hub/
|-- index.html              # Home page
|-- halloween.html          # Halloween Countdown Webpage
|-- thanksgiving.html       # Thanksgiving Countdown Webpage
|-- christmas.html          # Christmas Countdown Webpage
|-- contactMe.html          # Contact Me Webpage
|-- design.css              # Shared styles and per-page themes
|-- [SCRIPT_FILE].js        # Countdown logic
|-- README.md
```

## Customizing

To make a countdown for your own event:

1. Copy one of the holiday pages, e.g. `christmas.html`.
2. Change the target date in the file.
3. Set the `<body>` class to a theme name, e.g. `<body class="mytheme">`.
4. Add a matching `body.mytheme { ... }` rule in `design.css` with your own `background-image` or `background-color`. 

## Tech Stack
- **HTML5**                     for page structure
- **CSS3**                      with Flexbox for layout and per-page themes
- **JavaScript (vanilla)**      for the countdown logic
- **Google Fonts**              (Barlow)

## Roadmap

- [x] Halloween, Thanksgiving, and Christmas pages
- [ ] Add a New Year's page
- [ ] Calculate the next holiday date automatically instead of editing it by hand
- [ ] Make the layout fully responsive on mobile
- [ ] Check text contrase against the background photos (accessibility)

## Credits
- Font: [Barlow](https://fonts.google.com/specimen/Barlow) via Google Fonts.