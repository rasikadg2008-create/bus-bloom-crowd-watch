# crowd flow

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



- all buttons functional.

- Used sample data for the prototype.

- Shows "Unknown" when information is missing or outdated rather than making up a crowd level.



Added:



- A premium navigation bar

- Animated crowd level indicators

- Bus information cards

- A live status indicator

- A clear Low / Moderate / High / Unknown visual system

- A professional hero section

- Smooth hover animations

- Mobile responsive layouts

- Better spacing and typography



When a user enters a bus number or route and clicks Search:



- Search through the demo bus dataset.

- Displays matching buses.

- Shows their crowd levels and seats available.

- Displays a clear "Bus not found" message if no match exists.

- Allows the user to click a bus card to open its detailed dashboard.

Implemented real crowd classification logic using  JavaScript.



Inputs:

- Bus capacity

- Occupied seats




Calculate available seats = capacity - occupied seats.

Whenever occupancy changes, automatically update:



- Available seats

- Occupancy percentage

- Crowd status

- Last updated time



**Live app**: https://bus-bloom-crowd-watch.lovable.app


## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
