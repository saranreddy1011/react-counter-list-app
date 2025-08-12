
---

# React Counter & List App

A simple **React** application that allows users to increment/decrement a counter, add values to a list, and sort the list in ascending or descending order.

## 🚀 Features

### 1. **Counter Functionality**

* Displays a number initialized to `0`
* **"+"** button → Increment the number
* **"-"** button → Decrement the number (but not below `0`)
* **"Add"** button → Adds the current number to the list (only if greater than `0`)
* Resets counter to `0` after adding

### 2. **List Display**

* Displays all added numbers in a list
* **Optional:** Prevents duplicates

### 3. **Sorting Feature**

* **Sort** button → Toggles between ascending and descending order
* List updates accordingly

## 🎯 UI Layout

* Counter section at the top
* List section below
* Sort button clearly visible
* Clean layout (CSS or Tailwind)
* **Optional:** Responsive design

## 🛠️ Tech Stack

* **React.js** (Frontend)
* **useState** for state management
* No backend required
* Styled using CSS

## 📂 Project Structure

```
├── public/               # Static files
├── src/
│   ├── components/
│   │   ├── Counter.jsx
│   │   ├── ListView.jsx
│   ├── App.jsx            # Main App component
│   ├── App.css           # Styles
│   ├── index.js
├── package.json
├── README.md
```

## 🔧 Installation & Setup

```bash
# Clone the repository
git clone https://github.com/saranreddy1011/react-counter-list-app.git

# Navigate into the project folder
cd react-counter-list-app

# Install dependencies
npm install   # or yarn install

# Start development server
npm start     # or yarn start
```

## 🌐 Deployment

This project is deployed on **Vercel**.
🔗 [Live Demo](https://vercel.com/saran-reddys-projects/react-counter-list-app) 


---
