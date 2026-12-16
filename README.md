# My Collection – React Assignment

**Course:** CSE-2340 Software Development 1  
**Topic:** Books

## Run the project

1. Install Node.js v22 or higher.
2. Extract this project folder.
3. Open the folder in VS Code.
4. Open the terminal in VS Code and run:

```bash
npm install
npm install react-router-dom
npm run dev
```

5. Open the local address shown in the terminal.

## Before submitting

- Open `src/pages/About.jsx`.
- Replace `[Write your full name]` with your name.
- Replace `[Write your student ID]` with your student ID.
- You can edit the six books in `src/data/items.js`.
- Test `/`, `/items`, `/items/1`, `/about`, and `/items/999`.
- Push the project to a **public GitHub repository**.
- Do not upload the `node_modules` folder.

## Main React concepts used

- `BrowserRouter`, `Routes`, `Route`: page routing.
- `NavLink`: navigation links and active page styling.
- `useState`: stores the search text.
- `.filter()`: filters books while typing.
- `.map()`: displays one card for every book.
- `key={item.id}`: gives each rendered card a stable key.
- `useParams()`: reads the book ID from the URL.
- Conditional rendering: shows a message for an invalid ID or empty search result.
