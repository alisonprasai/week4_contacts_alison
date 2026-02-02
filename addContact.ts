import { Request, Response } from "express";
import { contacts } from "./contacts";

const addContact = (req: Request, res: Response) => {
  const {
    name: fullName,
    phone: phoneNumber,
    email: emailAddress,
    id: contactId,
  } = req.body;

  try {
    // validations
    if (!fullName) throw "Contact name is required.";
    if (!phoneNumber) throw "Phone number must be provided.";

    if (!/^9\d{9}$/.test(phoneNumber)) {
      throw "Phone number must begin with 9 and contain exactly 10 digits.";
    }

    if (emailAddress) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAddress)) {
        throw "Email address format is not valid.";
      }
    }

    if (!contactId) throw "Contact identifier is missing.";
  } catch (error) {
    res.status(400).json({
      message: error,
    });
    return;
  }

  contacts.push({
    id: contactId,
    name: fullName,
    phone: phoneNumber,
    email: emailAddress,
  });

  res.status(200).json({
    data: contacts,
  });
};

export default addContact;
