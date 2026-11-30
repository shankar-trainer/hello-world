# MongoDB Data Modeling

MongoDB data modeling is the process of organizing data into collections and documents based on how your application stores, reads, updates, and queries information.

Unlike relational databases (MySQL, SQL Server), MongoDB stores data in flexible, BSON-based documents.

## 1. Two main data modeling approaches

### A. Embedded documents (Embedding)

Store related data inside a single document.

Example: A customer with multiple addresses.

json

```json
{
  "_id": 101,
  "name": "John",
  "email": "john@example.com",
  "addresses": [
    {
      "type": "Home",
      "city": "Delhi",
      "country": "India"
    },
    {
      "type": "Office",
      "city": "Noida",
      "country": "India"
    }
  ]
}
```

Best when data is read togetherAdvantages:

- Fewer database queries.
- Fast data retrieval.
- Atomic updates to a single document.
- Simple data structure.

Disadvantages:

- Document size can grow.
- Updating duplicated information can be difficult.
- Not ideal for unlimited arrays.

### B. Referenced documents (Referencing)

Store related data in separate collections and connect them using IDs.

Example:

Customers collection

json

```json
{
  "_id": 101,
  "name": "John",
  "email": "john@example.com"
}
```

Orders collection

json

```json
{
  "_id": 501,
  "customerId": 101,
  "product": "Laptop",
  "amount": 75000
}
```

Best for independently managed dataAdvantages:

- Avoids large documents.
- Reduces unnecessary duplication.
- Suitable for large relationships.
- Easier to manage independent entities.

Disadvantages:

- May require multiple queries.
- `$lookup` may be needed to combine data.
- More complex application logic.

## 2. Embedding vs Referencing

| Criteria | Embedding | Referencing |
| --- | --- | --- |
| Data storage | Same document | Separate documents |
| Read performance | Usually faster | May need extra queries |
| Data duplication | Possible | Usually less |
| Relationships | Small/contained | Large/independent |
| Updates | Convenient together | Independent |
| Document size | Can grow | More controlled |

## 3. Types of relationships in MongoDB

### One-to-One

Example: User and Profile.

json

```json
{
  "_id": 1,
  "name": "John",
  "profile": {
    "age": 30,
    "city": "Delhi"
  }
}
```

### One-to-Many

Example: Customer and Orders.

For a small number of orders, embedding may work.

For customers with thousands of orders, referencing is generally better.

### Many-to-Many

Example: Students and Courses.

Students collection

json

```json
{
  "_id": 1,
  "name": "Rahul",
  "courseIds": [101, 102]
}
```

Courses collection

json

```json
{
  "_id": 101,
  "name": "MongoDB"
}
```

json

```json
{
  "_id": 102,
  "name": "Java"
}
```

## 4. Important MongoDB data modeling patterns

Some commonly used patterns in real-world applications:

| Pattern | Purpose |
| --- | --- |
| Extended Reference | Duplicate selected fields for faster reads |
| Subset Pattern | Store frequently accessed data separately |
| Bucket Pattern | Group time-series data into buckets |
| Attribute Pattern | Store variable attributes efficiently |
| Computed Pattern | Precalculate frequently needed values |
| Outlier Pattern | Handle unusually large documents |
| Polymorphic Pattern | Store different document types in one collection |

## 5. Real-world example: E-commerce database

A typical e-commerce database might have:

Users collection

User details and addresses

Orders collection

Customer ID, order date, order status, items

Products collection

Product ID, name, price, category

An order document could look like:

json

```json
{
  "_id": 5001,
  "userId": 101,
  "orderDate": "2026-11-30",
  "status": "Shipped",
  "items": [
    {
      "productId": 201,
      "productName": "Laptop",
      "price": 75000,
      "quantity": 1
    },
    {
      "productId": 202,
      "productName": "Mouse",
      "price": 1000,
      "quantity": 2
    }
  ],
  "totalAmount": 77000
}
```

Notice that product names and prices are embedded in the order items. This preserves historical order details even if the product's current price changes.

## 6. Golden rules for MongoDB data modeling

1. Design your schema based on application queries.
2. Identify frequently accessed data.
3. Embed data that is accessed together.
4. Reference data that grows independently.
5. Avoid unbounded arrays.
6. Consider the 16 MB maximum BSON document size.
7. Create indexes based on query patterns.
8. Avoid unnecessary `$lookup` operations.
9. Consider write frequency and update patterns.
10. Denormalize selectively when it improves performance.

## What would you like to learn next?

Learning level

Beginner

Practical real-world examples Practical real-world examples

Advanced system design and interviews

Topic

Embedding vs Referencing in depth Embedding vs Referencing in depth

Schema design with real projects

Relationship modeling

Interview questions

Advanced design patterns

 Continue learning