import { Request, Response } from "express";
import { contacts } from "./contacts";

const editContact = (req: Request, res: Response) => {
  const contactId = Number(req.params.id);
  const { phone: newPhone, name: newName, email: newEmail } = req.body;

  const targetContact: any = contacts.find((item: any) => {
    return item.id === contactId;
  });

  if (!targetContact) {
    res.status(400).json({
      message: "The requested contact could not be found.",
    });
    return;
  } else {
    try {
      if (newName) {
        targetContact.name = newName;
      }

      // validations
      if (newPhone) {
        if (!/^9\d{9}$/.test(newPhone)) {
          throw "Phone number must begin with 9 and contain exactly 10 digits.";
        }
        targetContact.phone = newPhone;
      }

      if (newEmail) {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail)) {
          throw "Email address format is not valid.";
        }
        targetContact.email = newEmail;
      }
    } catch (error) {
      res.status(400).json({
        message: error,
      });
      return;
    }
  }

  res.status(200).json({
    status: "Contact updated successfully",
    data: targetContact,
  });
};

export default editContact;
