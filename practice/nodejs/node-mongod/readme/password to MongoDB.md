To add a password to MongoDB, you need to enable authentication by creating a database user with a username and password.

## 1. Create a MongoDB user with a password

Open MongoDB Shell (`mongosh`).

Switch to the admin database:

javascript

```javascript
use admin
```

Create a user:

javascript

```javascript
db.createUser({
  user: "admin",
  pwd: "MyStrongPassword123",
  roles: [
    {
      role: "root",
      db: "admin"
    }
  ]
})
```

## 2. Enable authentication

In your MongoDB configuration file (`mongod.conf`), add:

yaml

```yaml
security:
  authorization: enabled
```

## 3. Restart MongoDB

Linux:

bash

```bash
sudo systemctl restart mongod
```

Windows: Restart the MongoDB service.

## 4. Connect with username and password

bash

```bash
mongosh -u admin -p --authenticationDatabase admin
```

MongoDB will prompt you to enter the password.

Alternatively:

bash

```bash
mongosh "mongodb://admin:MyStrongPassword123@localhost:27017/?authSource=admin"
```

## 5. Create a user for a specific database

For example, create a user for `mydb`:

javascript

```javascript
use mydb

db.createUser({
  user: "myuser",
  pwd: "MyPassword123",
  roles: [
    {
      role: "readWrite",
      db: "mydb"
    }
  ]
})
```

Connect:

bash

```bash
mongosh -u myuser -p --authenticationDatabase mydb
```

Important Use a strong password and avoid putting real passwords directly in connection strings or source code.

Which MongoDB are you using?

- MongoDB Compass
- MongoDB installed locally (Windows/Linux)
- MongoDB Atlas (Cloud)
- MongoDB with Node.js / Express

I can show you the exact steps for your setup.