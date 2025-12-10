# Free Food Finder

## Live Demo

**[View Live Application](https://free-food-finder.onrender.com/)**

## Project Description

Free Food Finder is a full-stack web application that helps students and community members locate free meal opportunities in the Portland/Vancouver metro area. Users can browse locations, search by ZIP code, filter by keywords in descriptions (like "kids" or "burrito"), and get directions via Google Maps.

This project was built as my term project for CS 233W Full-Stack Web Development at Clackamas Community College.

## Personal Background & History

When SNAP was shut down in November 2025 I found myself without food benefits, along with many other students and vulnerable human beings.

Food pantries had very limited hours, and the lines were often very long. Not everyone has access to a kitchen to cook, or has dietary challenges. A lot of people needed a meal ready to **eat right** away.

Back in October 2025, I created a simple Google Map with a list of restaurants offering free meals, sourced from: social media, news articles, social workers and case managers.

This is my take on re-creating that list while showcasing what I've learned in my Full Stack Web Development class in Fall 2025.

## Technologies Used

- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose ODM
- **Environment Management:** dotenv
- **Frontend:** EJS templating engine
- **Styling:** Custom CSS with Google Fonts
- **Google Maps** Search links for easy directions

## Features

- **Browse all locations** - View all 51+ free food locations in the database
- **Filter by ZIP code** - Find locations in a specific area
- **Search descriptions** - Search for keywords like "burrito", "kids", "pizza" using regex
- **View details** - See full information about each location
- **Get directions** - Click to open location in Google Maps
- **Add new locations** - Contribute new free food locations
- **Edit locations** - Update existing location information
- **Delete locations** - Remove outdated locations with confirmation

## Screenshots

### Home Page
![Home Page](public/images/home.png)

### All Locations
![All Locations](public/images/locations.png)

### Location Detail
![Location Detail](public/images/location-details.png)

### Add Location Form
![Add Location](public/images/add-location.png)

### Edit Location Form
![Edit Location](public/images/edit-location.png)

### Mobile View
![Mobile View](public/images/mobile.png)

## Setup Instructions

### Prerequisites

- Node.js
- MongoDB Atlas account (MongoDB Compass program if you're looking to import csv / json)
- Git
- dotenv for environment variable management
- npm (comes with Node.js)

### Installation

1. **Clone the repository:**
   
   Use Git to clone this repository to your local machine, or download it as a ZIP file from GitHub.

2. **Install dependencies:**
   
   Open your terminal/command prompt, navigate to the project folder, and run:
   
   npm install

3. **Set up environment variables:**
   
   Create a `.env` file in the root directory and add your MongoDB connection string:
   
   MONGODB_URI=your_mongodb_connection_string_here
   PORT=3000
   
   See `.env.example` for a template.

4. **Start the server:**
   
   In your terminal, run:
   
   node server.js

5. **Open in browser:**
   
   Navigate to http://localhost:3000

## API Routes

### Locations

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/locations` | List all locations (supports `? zip=` and `?search=` query params) |
| GET | `/locations/add` | Display form to add new location |
| POST | `/locations/add` | Create new location |
| GET | `/locations/:id` | View single location details |
| GET | `/locations/edit/:id` | Display form to edit location |
| POST | `/locations/edit/:id` | Update existing location |
| GET | `/locations/delete/:id` | Display delete confirmation |
| POST | `/locations/delete/:id` | Delete location |

### Query Examples

**Filter by ZIP code:**
```
GET /locations?zip=97209
```

**Search descriptions:**
```
GET /locations?search=burrito
```

**Combine filters:**
```
GET /locations?zip=97035&search=kids
```

## Database Schema

**Collection:** `food_locations`

**Fields:**
- `Name` (String, required) - Location name
- `Street Address` (String, required) - Street address
- `City` (String, required) - City name
- `State` (String, required) - State abbreviation (OR or WA)
- `ZIP` (Number, required) - ZIP code
- `Hours` (String, required) - Operating hours
- `Description` (String, required) - Details about free food offerings

## Author

**Justin R**
Clackamas Community College | CS-233W Fall 2025

## License

This project is for educational purposes as part of a college course.

## Acknowledgements

- Free food locations data sourced from publicly available community resources
- Additional style credits listed in style.css comments