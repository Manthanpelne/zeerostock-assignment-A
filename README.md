# Inventory Search API + UI (Zeerostock)

A high-performance inventory search tool built with the **MERN** stack (MongoDB, Express, React, Node.js) and **Tailwind CSS**. This application allows buyers to search surplus inventory across multiple suppliers with real-time filtering.

---

## Links
 1. **Netlify Link** - https://symphonious-figolla-bae02b.netlify.app/
 2. **GITHUB Link** -  https://github.com/Manthanpelne/zeerostock-assignment-A


## 🔍 Search Logic Explanation

The application uses a **Dynamic Query Builder** pattern to handle multiple filter combinations efficiently.

### 1. Smart Text Search
Instead of strict matching,our backend uses MongoDB’s `$regex` operator with the `i` (case-insensitive) flag.
* **Why:** If a user searches for "pump," they will find "Hydraulic Pump," "PUMP," and "Submersible pump." 

### 2. Flexible Price Filtering
We utilize `$gte` (Greater Than or Equal) and `$lte` (Less Than or Equal) operators.
* **The Logic:** The API is designed to handle partial inputs. If you only provide a `minPrice`, it filters everything above that value. The search only triggers a "Range" filter if both values are present.

### 3. Integrated Error handling
Both the Frontend and Backend share the same logic to prevent invalid data processing.
* **Price Validation:** If `minPrice` is greater than `maxPrice`, the frontend blocks the API request and displays a helpful error message. This saves server bandwidth and prevents unnecessary database queries.



---

## 🚀 Performance Optimization (Large Datasets)

While the current dataset is small, the following optimizations ensure the app can scale to millions of records:

### 1. Application Level: Debouncing
I implemented **Lodash Debounce** on the search inputs.
* **The Fix:** The app waits **500ms** after the user stops typing before hitting the API.
* **The Impact:** This prevents "Network Flooding." Instead of sending 10 requests for a 10-letter word, we send only **one**, reducing server load by up to 90%.

### 2. Database Level: Compound Indexing
In a production environment with massive data, I would implement **Compound Indexing** in MongoDB.
* **The Code:** `productSchema.index({ category: 1, price: 1 });`
* **The Impact:** Instead of a "Collection Scan" (reading every single file), the database uses a B-Tree structure to "jump" directly to the relevant category and price range, making the search near-instant.



---

## 🛠️ Edge Cases Handled
* **Empty queries:** Returning all results when no filters are applied.
* **Clean input queries:** Stripping empty strings from the URL to keep API requests clean.
* **No matches:** A dedicated "No results found" UI state.
* **Case insensitivity:** Ensuring "SAFETY" and "safety" with identical results for clean user experience.

---


## ⚙️ How to Run
1. **Backend:** - `cd backend`
   - `npm install`
   - `npm run server`
2. **Frontend:** - `cd frontend`
   - `npm install`
   - `npm run dev` 


## Environment Variables
 1. **MONGO_URI** - ***********
 2. **PORT** - ****

