/** locations. js
 * 
 * author: justin rybacki
 * description: router for all location CRUD operations
 * 12/9/2025
 **/

const express = require('express');
const router = express.Router();
const Location = require('../models/locations');

// GET /locations - list all locations with zip and search filters optoins
router.get('/', async (req, res) => {
  try {
    let filter = {};
    
    // if zip query parameter exists, filter by it
    if (req.query.zip) {
    const zipValue = parseInt(req.query.zip. trim());
    if (!isNaN(zipValue)) {
        filter.ZIP = zipValue;
    }
    }
    
    // if search query parameter exists, search descriptions with regex
    if (req.query. search) {
      console.log('Description search requested:', req.query.search);  // debug
      // case-insensitive regex search - finds partial matches
      filter.Description = { $regex: req.query.search, $options: 'i' };
    }
    
    console.log('Filter object:', filter);  // debug
    
    const locations = await Location. find(filter).sort({ Name: 1 });
    
    console.log('Locations found:', locations.length);  // debug
    
    res.render('locations', {
      pageTitle: 'Free Food Finder - All Locations',
      locations,
      filterZip: req.query.zip || '',
      filterSearch: req.query.search || ''
    });
  } catch (err) {
    console.error(err);
    res.status(500).send('server error');
  }
});

// GET /locations/add - show add form
router.get('/add', (req, res) => {
  res.render('location-add', {
    pageTitle:  'Free Food Finder - Add New Location',
    error: null,
    formData:  {}
  });
});

// POST /locations/add - process add form
router.post('/add', async (req, res) => {
  try {
    console.log('Received form data:', req.body);  // debug
    
    const newLocation = await Location.create({
      Name: req.body.Name,
      'Street Address': req.body['Street Address'] || req.body.Street_Address,
      City: req. body.City,
      State: req.body.State,
      ZIP: req.body.ZIP,
      Hours: req.body. Hours,
      Description: req. body.Description
    });
    
    console.log('New location created:', newLocation);  // debug
    res.redirect('/locations');
  } catch (err) {
    console.error('Error adding location:', err);
    
    // check if it's a validation error
    let errorMessage = 'Error adding location.  Please check your input and try again.';
    
    if (err.name === 'ValidationError') {
      // extract specific validation errors
      const errors = Object.values(err.errors).map(e => e.message);
      errorMessage = 'Validation failed: ' + errors.join(', ');
    }
    
    // re-render the form with error message and preserve user input
    res.render('location-add', {
      pageTitle: 'Free Food Finder - Add New Location',
      error: errorMessage,
      formData: req.body  // preserve user typed
    });
  }
});

// GET /locations/edit/:id - show edit form
router.get('/edit/:id', async (req, res) => {
  try {
    const location = await Location.findById(req.params.id);
    
    if (!location) {
      return res.status(404).send('location not found');
    }
    
    res.render('location-edit', {
      pageTitle:  `Free Food Finder - Edit ${location.Name}`,
      location,
      error: null  // no error on initial load
    });
  } catch (err) {
    console.error(err);
    res.status(500).send('server error');
  }
});

// POST /locations/edit/: id - process edit form
router.post('/edit/:id', async (req, res) => {
  try {
    console.log('Received edit data:', req.body);  // debug
    
    await Location.findByIdAndUpdate(req.params.id, {
      Name: req.body.Name,
      'Street Address': req.body['Street Address'],
      City: req.body.City,
      State: req.body.State,
      ZIP: req.body.ZIP,
      Hours: req.body.Hours,
      Description: req.body.Description
    }, { runValidators: true });
    
    console.log('Location updated successfully');  // debug
    res.redirect('/locations');
  } catch (err) {
    console.error('Error updating location:', err);
    
    let errorMessage = 'Error updating location.  Please check your input and try again.';
    
    if (err.name === 'ValidationError') {
      const errors = Object.values(err.errors).map(e => e.message);
      errorMessage = 'Validation failed: ' + errors.join(', ');
    }
    
    // re-render the form with error message and preserve user input
    const locationData = { ...req.body, _id: req.params.id };
    
    res.render('location-edit', {
      pageTitle: `Free Food Finder - Edit Location`,
      error: errorMessage,
      location: locationData 
    });
  }
});

// GET /locations/delete/:id - show delete confirmation
router.get('/delete/:id', async (req, res) => {
  try {
    const location = await Location.findById(req.params.id);
    
    if (!location) {
      return res.status(404).send('location not found');
    }
    
    res.render('location-delete', {
      pageTitle: `Free Food Finder - Delete ${location.Name}`,
      location
    });
  } catch (err) {
    console.error(err);
    res.status(500).send('server error');
  }
});

// POST /locations/delete/:id - actually delete location
router.post('/delete/:id', async (req, res) => {
  try {
    console.log('Deleting location with ID:', req.params.id);  // debug
    
    await Location.findByIdAndDelete(req.params.id);
    
    console.log('Location deleted successfully');  // debug
    res.redirect('/locations');
  } catch (err) {
    console.error('Error deleting location:', err);
    res.status(500).send('error deleting location');
  }
});

// GET /locations/: id - view single location details
// *** PERSONAL REMINDER!! THIS MUST BE LAST because : id matches anything ***
// this caused so much headache and is why I added several //debug console logs
router.get('/:id', async (req, res) => {
  try {
    const location = await Location.findById(req.params.id);
    
    if (!location) {
      return res.status(404).send('location not found');
    }
    
    // build google maps search url
    const address = `${location.Name}, ${location['Street Address']}, ${location.City}, ${location.State} ${location.ZIP}`;
    const mapsUrl = `https://www.google.com/maps/search/? api=1&query=${encodeURIComponent(address)}`;
    
    res.render('location-detail', {
      pageTitle: `Free Food Finder - Details for ${location.Name}`,
      location,
      mapsUrl
    });
  } catch (err) {
    console.error(err);
    res.status(500).send('server error');
  }
});

module.exports = router;