## MongoDB One-to-Many Relationship Example

A one-to-many relationship means one document is related to multiple documents.

For example:

- One user can have many orders.
- One department can have many employees.
- One student can have many courses.

Let's understand using a User and Orders example.

### 1. Using Referencing (Recommended for large data)

Users Collection

json

```json
{
  "_id": 1,
  "name": "Rahul",
  "email": "rahul@gmail.com"
}
```

Orders Collection

json

```json
[
  {
    "_id": 101,
    "product": "Laptop",
    "price": 50000,
    "userId": 1
  },
  {
    "_id": 102,
    "product": "Mobile",
    "price": 20000,
    "userId": 1
  },
  {
    "_id": 103,
    "product": "Headphones",
    "price": 2000,
    "userId": 1
  }
]
```

Here:

- One user has multiple orders.
- `userId` connects orders to the user.
- One user ID can exist in multiple order documents.

### 2. Fetch User with All Orders

Using MongoDB `$lookup`:

javascript

```javascript
db.users.aggregate([
  {
    $lookup: {
      from: "orders",
      localField: "_id",
      foreignField: "userId",
      as: "orders"
    }
  }
])
```

Output:

json

```json
{
  "_id": 1,
  "name": "Rahul",
  "email": "rahul@gmail.com",
  "orders": [
    {
      "_id": 101,
      "product": "Laptop",
      "price": 50000,
      "userId": 1
    },
    {
      "_id": 102,
      "product": "Mobile",
      "price": 20000,
      "userId": 1
    },
    {
      "_id": 103,
      "product": "Headphones",
      "price": 2000,
      "userId": 1
    }
  ]
}
```

### 3. Using Embedding

You can also store multiple orders inside one user document.

json

```json
{
  "_id": 1,
  "name": "Rahul",
  "email": "rahul@gmail.com",
  "orders": [
    {
      "product": "Laptop",
      "price": 50000
    },
    {
      "product": "Mobile",
      "price": 20000
    },
    {
      "product": "Headphones",
      "price": 2000
    }
  ]
}
```

### 4. Referencing vs Embedding

| Referencing | Embedding |
| --- | --- |
| Separate collections | Same document |
| Uses `$lookup` | No `$lookup` needed |
| Good for large relationships | Good for small relationships |
| Easier to update independently | Easier to fetch related data |

### 5. Real-world relationship diagram

Users Collection

Rahul (User ID: 1)

One-to-Many

Order 1

Laptop

userId: 1

Order 2

Mobile

userId: 1

Order 3

Headphones

userId: 1

Interview Tip: MongoDB supports one-to-many relationships using both embedding and referencing. Use referencing when related data grows significantly or needs to be managed independently.