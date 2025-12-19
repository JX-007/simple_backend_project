#Simple Shopping Item Logger - REST API(CRUD)#

##Context##
Website for users to log shopping items, storing items by item name and cost of buying item.
Automatic allocation of ID for each item logged.

System should allow users to:
1) POST: Add new items to store
2) GET: Read all item details
3) GET: Read specific item details using Item ID
4) PUT: Update specific items name or price
5) DELETE: Delete item by ID

Objective
*Narrow scope project to explore and utilise RESTful APIs using CRUD functions.
Showcase understanding of RESTful APIs*

Pre-Conditions
1) Node.js installed

To run(bash):
1) cd .\simple_crud_api\

Run Final (node index.js)
- **npm start**

Run for continuous testing/ debugging (nodemon index.js)
- **npm run dev**

-------------------------------------------------------------------------------------------------
Test with Postman
1) POST (http://localhost:3000/shopping/items)
//
{
  "name": "Orange",
  "price": 1.4
}
//

2) GET (http://localhost:3000/shopping/items) OR 
(http://localhost:3000/shopping/item/id) -- replace id with specific id number

3) PUT (http://localhost:3000/shopping/items/id) -- replace id with specific id number
//
{
  "price": 1.6
}
//

4) DELETE (http://localhost:3000/shopping/items/id ) -- replace id with specific id number
