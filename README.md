# Animal Shelter Website

A full-stack multilingual website for an animal shelter with Arabic and English support. The website includes features for animal adoption, volunteer applications, rescue reporting, and fostering programs.

## Features

- 🌍 **Multilingual Support**: Arabic and English with RTL support
- 🐾 **Animal Adoption**: Browse and apply to adopt animals
- 🚨 **Rescue Reporting**: Report animals in need of rescue
- 👥 **Volunteer Program**: Apply to volunteer at the shelter
- 🏠 **Fostering Program**: Apply to foster animals temporarily
- 📱 **Responsive Design**: Works on all devices
- 🎨 **Modern UI**: Beautiful and intuitive user interface

## Tech Stack

### Frontend
- React 18
- React Router DOM
- Styled Components
- React i18next (Internationalization)
- React Icons
- Axios

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- CORS
- Multer (for file uploads)
- Express Validator

## Project Structure

```
animals-shelter/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── styles/        # Global styles and theme
│   │   ├── i18n/          # Internationalization
│   │   └── App.js
│   └── package.json
├── server/                # Node.js backend
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   ├── index.js          # Server entry point
│   └── package.json
├── package.json          # Root package.json
└── README.md
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd animals-shelter
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Set up environment variables**
   ```bash
   cd server
   cp env.example .env
   ```
   
   Edit the `.env` file with your MongoDB connection string:
   ```
   MONGODB_URI=mongodb://localhost:27017/animals-shelter
   PORT=5000
   NODE_ENV=development
   ```

4. **Start MongoDB**
   - If using local MongoDB, make sure it's running
   - If using MongoDB Atlas, update the connection string in `.env`

5. **Run the application**
   ```bash
   npm run dev
   ```
   
   This will start both the backend server (port 5000) and frontend development server (port 3000).

## Usage

### Development
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

### Production
1. Build the frontend:
   ```bash
   cd client
   npm run build
   ```

2. Start the production server:
   ```bash
   cd server
   npm start
   ```

## API Endpoints

### Animals
- `GET /api/animals` - Get all animals
- `GET /api/animals/:id` - Get single animal
- `POST /api/animals` - Create new animal
- `PUT /api/animals/:id` - Update animal
- `DELETE /api/animals/:id` - Delete animal

### Adoptions
- `GET /api/adoptions` - Get all adoption applications
- `GET /api/adoptions/:id` - Get single adoption
- `POST /api/adoptions` - Create adoption application
- `PUT /api/adoptions/:id` - Update adoption status
- `DELETE /api/adoptions/:id` - Delete adoption

### Volunteers
- `GET /api/volunteers` - Get all volunteers
- `GET /api/volunteers/:id` - Get single volunteer
- `POST /api/volunteers` - Create volunteer application
- `PUT /api/volunteers/:id` - Update volunteer
- `PATCH /api/volunteers/:id/hours` - Update volunteer hours

### Rescues
- `GET /api/rescues` - Get all rescue reports
- `GET /api/rescues/:id` - Get single rescue
- `POST /api/rescues` - Create rescue report
- `PUT /api/rescues/:id` - Update rescue status
- `PATCH /api/rescues/:id/assign` - Assign volunteer to rescue

### Fostering
- `GET /api/fostering` - Get all fostering applications
- `GET /api/fostering/:id` - Get single fostering
- `POST /api/fostering` - Create fostering application
- `PUT /api/fostering/:id` - Update fostering
- `POST /api/fostering/:id/vet-visits` - Add vet visit record

## Database Models

### Animal
- Basic info (name, species, age, gender, size, color)
- Health status and medical records
- Adoption status
- Images and descriptions (multilingual)

### Adoption
- Adopter information
- Animal reference
- Application status
- Adoption contract details

### Volunteer
- Personal information
- Availability and interests
- Experience and skills
- Volunteer hours tracking

### Rescue
- Reporter information
- Animal details
- Location and urgency
- Status tracking

### Fostering
- Foster parent information
- Animal reference
- Fostering duration
- Vet visit records

## Internationalization

The website supports Arabic and English languages with:
- RTL (Right-to-Left) support for Arabic
- Language switching in the navigation
- All text content translated
- Proper date and number formatting

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please contact the development team or create an issue in the repository.

---

Made with ❤️ for animal welfare
