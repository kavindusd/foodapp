const Contact = require('../models/Contact');

// Create a new contact message
//@route POST/api/contacts
const createContact = async (req, res) => {
    try{
        const newContact = new Contact(req.body);
        const savedContact = await newContact.save();
        res.status(201).json(savedContact);
    } catch (error) {
        res.status(400).json({message: error.message});
    }
};

module.exports = {createContact};