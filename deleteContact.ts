import { Request, Response } from "express";
import { contacts } from "./contacts";

const deleteContact = (req: Request, res: Response) => {
  const contactId = Number(req.params.id);
  const contactIndex = contacts.findIndex((item) => item.id === contactId);

  if (contactIndex === -1) {
    res.status(404).json({
      message: "No contact found with the specified identifier.",
    });
    return;
  }

  contacts.splice(contactIndex, 1);

  res.json({
    message: "The contact has been removed successfully.",
  });
};

export default deleteContact;
