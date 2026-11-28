# Bus Bloom Crowd Watch

Create a professional, modern, fully responsive website for a college hackathon project called CrowdFlow.



CrowdFlow helps passengers know the crowd level of public buses before boarding.



The tagline is: "Know the crowd before you board."



DESIGN:



- Professional transportation technology dashboard

- Dark navy blue background

- Cyan and teal accent colors

- Modern cards with rounded corners

- Clean typography

- Smooth animations

- Mobile-friendly design

- Make it look like a real startup product, not a simple college project



PAGES/SECTIONS:



1. HOME PAGE



- CrowdFlow logo and navigation

- Hero section with tagline

- "Find Your Bus" search button

- Bus illustration

- Short explanation of how the system works



2. BUS SEARCH



- Search by bus number

- Search by route

- Show sample buses



3. BUS CROWD DASHBOARD

   Display:



- Bus number

- Route

- Current crowd status

- Seats available

- Estimated occupancy

- Last updated time

- Crowd indicator



Crowd status must have 4 states:

LOW - Green

MODERATE - Yellow

HIGH - Red

UNKNOWN - Grey



4. CONDUCTOR DASHBOARD

   Create a demo control panel where a conductor can:



- Select a bus

- Enter total bus capacity

- Enter currently occupied seats

- Update available seats

- Submit the crowd information



5. LIVE UPDATES

   When the conductor updates bus occupancy, the passenger dashboard should reflect the updated data immediately in the demo.



6. SAMPLE BUSES

   Create 3 demo buses with different routes and crowd levels.



7. HOW IT WORKS

   Explain:

   Conductor update → Server receives data → Crowd status calculated → Passenger sees the update.



IMPORTANT:



- Make all buttons functional.

- Use sample data for the prototype.

- Don't pretend to have real GPS, real bus tracking, or official transport data.

- Clearly mark the system as a demo prototype.

- Show "Unknown" when information is missing or outdated rather than making up a crowd level.



Create the complete working frontend with clean structure and good user experience.

Step 2

Improve the UI to make it look like a winning hackathon project.



Make the homepage visually impressive but not cluttered.



Add:



- A premium navigation bar

- Animated crowd level indicators

- Bus information cards

- A live status indicator

- A clear Low / Moderate / High / Unknown visual system

- A professional hero section

- Smooth hover animations

- Mobile responsive layouts

- Better spacing and typography

- A visual explanation of how CrowdFlow works



Keep the dark navy, cyan and teal theme.



Do not remove existing functionality or break any working features.



Step 3

Make the bus search fully functional.



When a user enters a bus number or route and clicks Search:



- Search through the demo bus dataset.

- Display matching buses.

- Show their crowd levels and seats available.

- Display a clear "Bus not found" message if no match exists.

- Allow the user to click a bus card to open its detailed dashboard.



Do not make the search button decorative.



Step 4

Implement real crowd classification logic in JavaScript.



Inputs:



- Bus capacity

- Occupied seats



Calculate:

Occupancy percentage = occupied seats / capacity × 100



Rules:



- 0 to 40% = Low

- Above 40% to 70% = Moderate

- Above 70% = High

- Invalid or missing data = Unknown



Calculate available seats = capacity - occupied seats.



Validate the inputs and prevent occupied seats from exceeding bus capacity or being negative.



Whenever occupancy changes, automatically update:



- Available seats

- Occupancy percentage

- Crowd status

- Last updated time



Use this logic consistently throughout the website.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://bus-bloom-crowd-watch.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/f801379d-e239-5b68-acd0-e219f4451b99).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
