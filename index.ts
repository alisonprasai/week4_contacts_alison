import express from "express";
import addContact from "./addContact";
import deleteContact from "./deleteContact";
import editContact from "./editContact";
import getContacts from "./getContacts";
import getSinglecontact from "./getSingleContact";

const server = express();

server.use(express.json());

server.listen(8000, () => {
  console.log("Server started successfully");
});

// get all tasks
server.get("/api/contacts", getContacts);

//singe task

server.get("/api/contact/:id", getSinglecontact);

// add task
server.post("/api/contacts", addContact);

// edit task

server.put("/api/contacts/:id", editContact);

// delete
server.delete("/api/contacts/:id", deleteContact);
