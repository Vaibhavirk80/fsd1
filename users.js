
//6
var express = require('express');
var router = express.Router();
var Student = require('../models/Student');
 
// POST - Add a new student
router.post('/add', function(req, res) {
    var student = new Student({
        name: req.body.name,
        usn: req.body.usn,
        email: req.body.email,
        age: req.body.age
    });
 
    student.save()
        .then(function() {
            res.send('Student added successfully');
        })
        .catch(function(err) {
            res.status(500).send(err.message);
        });
});
 
// GET - Display all students
router.get('/all', function(req, res) {
    Student.find()
        .then(function(students) {
            res.json(students);
        })
        .catch(function(err) {
            res.status(500).send(err.message);
        });
});
 
module.exports = router;

//5
// line 3-7 and keep the last line
const { body, validationResult } = require('express-validator');

// POST route with validation
router.post('/register',
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Enter a valid email'),
    body('age').isInt({ min: 18 }).withMessage('Age must be 18 or above'),
    function(req, res) {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        res.send('Student registered successfully');
    }
);

//7
var express = require('express');
var router = express.Router();
var Student = require('../models/Student');
 
router.put('/update', function(req, res) {
       Student.findOneAndUpdate(
           { usn: req.body.usn },
           {
              name: req.body.name,
              email: req.body.email,
              age: req.body.age
          },
          { new: true }
      )
      .then(function(student) {
          if (!student) {
              return res.send('Student not found');
          }
          res.send('Student updated successfully');
      })
      .catch(function(err) {
          res.status(500).send(err.message);
      });
  });

  // DELETE - Delete a student
  router.delete('/delete', function(req, res) {
      Student.findOneAndDelete({ usn: req.body.usn })
      .then(function(student) {
          if (!student) {
              return res.send('Student not found');
          }
         res.send('Student deleted successfully');
      })
      .catch(function(err) {
          res.status(500).send(err.message);
      });
  });

 module.exports = router;


