import {db }from "../config/connectionDb.js";
export const getBook = async (req, res) => {

    try {
        const books = await db.collection('books').find({}).toArray()
        if (books) {
            res.json(books);
        }

    } catch (e) {
        res.status(404).json({ error: "Books not found" });
        console.log(e);

    }
}
