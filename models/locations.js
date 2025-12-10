/** locations.js
 * 
 * author: justin rybacki
 * description: mongoose schema for food location documents
 * 
 * 12/9/2025
 **/

const mongoose = require('mongoose');

const locationSchema = new mongoose.Schema({
  Name: { 
    type: String, 
    required: true,
    trim: true,
    minlength: 2,
    maxlength: 100
  },
  'Street Address': { 
    type: String, 
    required:  true,
    trim: true,
    minlength: 5,
    maxlength: 200
  },
  City:  { 
    type: String, 
    required: true,
    trim: true,
    minlength: 2,
    maxlength: 50
  },
  State: { 
    type: String, 
    required: true,
    enum: ['OR', 'WA'],
    uppercase: true
  },
  ZIP: { 
    type: Number, 
    required: true,
    min: 10000,
    max: 99999
  },
  Hours: { 
    type: String, 
    required: true,
    trim: true
  },
  Description: { 
    type: String, 
    required: true,
    trim: true,
    minlength: 10,
    maxlength: 1000
  }
});

module.exports = mongoose.model('Location', locationSchema, 'food_locations');