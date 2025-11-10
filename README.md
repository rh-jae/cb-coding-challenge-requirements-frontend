# Incident Dashboard

A React-based dashboard for displaying airport incidents by location.

## Overview

This project displays incidents occurring at various airport locations in either a table or list format, depending on the browser width. Incident data is fetched from a provided fake API and sorted by priority and date.

## Features

- Fetches all incidents from the fake API and removes duplicates (by id)
- Sorts incidents by ascending priority and descending date/time
- Responsive UI:  
  - Table view for browser width ≥ 600px  
  - List view for browser width < 600px
- Displays priority icons, incident name, local date/time (with AM/PM in uppercase), priority label (High/Medium/Low), and location name
- Row hover background color as shown in the provided screenshot
- Works in the latest version of Chrome

## Tech Stack

- React.js (functional components, hooks)
- CSS (component-scoped styles)
- JavaScript (ES6+)

## Folder Structure