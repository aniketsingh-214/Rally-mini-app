# Rally Mini-App 🎾⚽🏀

A simple and lovable mini-app for exploring and joining sports events. Users can browse events, see who’s joining, pick a date, and confirm their booking. Built with **MERN stack** and **TailwindCSS**.

---

## **Features**

* Explore upcoming sports events (Tennis, Football, Basketball…)
* Filter events by sport type
* View event details including description, organizer, and participants
* Select preferred date/time for the event
* Simple checkout flow with booking confirmation
* Responsive mobile-first design

---

## **Tech Stack**

* **Frontend:** React, React Router, TailwindCSS, Axios
* **Backend:** Node.js, Express.js, CORS
* **Mock Data:** Stored in backend (`mockEvents.js`)

---

## **Project Structure**

```
rally-mini-app/
│
├─ backend/              # Backend server
│  ├─ server.js
│  └─ data/mockEvents.js
│
└─ frontend/             # Frontend React app
   ├─ src/
      ├─ components/    # Reusable UI components (Header, EventCard, AvatarList)
      └─ pages/         # Pages (Explore, EventDetails, Checkout)
```

---

## **Installation**

### Backend

```bash
cd rally-mini-app/backend
npm install express cors nanoid
node server.js
```

Backend runs on: `http://localhost:4000`

---

### Frontend

```bash
cd rally-mini-app/frontend
npm install
npm run dev
```

Frontend runs on: `http://localhost:5173`

> Make sure backend is running before testing frontend.

---

## **How to Use**

1. Open the frontend in the browser.
2. Browse the Explore page to see all events.
3. Click an event to see details and participants.
4. Select a date and proceed to checkout.
5. Enter your name and confirm booking.
6. See your booking confirmation on the confirmation screen.

---

## **Notes**

* All data is **mock data** for demo purposes.
* Designed to be **simple, responsive, and fun** for users.
* You can extend it with **real database and authentication** if needed.



