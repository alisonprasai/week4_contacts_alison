import { Request, Response } from "express";
import { contacts } from "./contacts";

const getSinglecontact = (req: Request, res: Response) => {
  const contactId = Number(req.params.id);

  res.status(200).json({
    data: contacts.find((item: any) => {
      return item.id === contactId;
    }),
  });
};

export default getSinglecontact;
