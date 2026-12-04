You can use Spring Boot + Embedded MongoDB to run MongoDB automatically during application startup, without installing a separate MongoDB server.

A simple way is to use Flapdoodle Embedded MongoDB.

## 1\. Maven dependencies

Add these dependencies to your `pom.xml`:

xml

```xml
<dependencies>
    <!-- Spring Boot MongoDB -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-data-mongodb</artifactId>
    </dependency>

    <!-- Embedded MongoDB -->
    <dependency>
        <groupId>de.flapdoodle.embed</groupId>
        <artifactId>de.flapdoodle.embed.mongo</artifactId>
        <version>4.20.0</version>
        <scope>test</scope>
    </dependency>
</dependencies>
```

Note: The above Flapdoodle dependency is test-scoped. For an embedded MongoDB server during normal application startup, use a compatible Flapdoodle version and configure its runtime lifecycle.

## 2\. Application configuration

For a normal local MongoDB instance:

properties

```properties
spring.data.mongodb.host=localhost
spring.data.mongodb.port=27017
spring.data.mongodb.database=testdb
```

## 3\. Create a MongoDB document

`User.java`

java

```java
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "users")
public class User {

    @Id
    private String id;

    private String name;
    private String email;

    // Getters and setters
}
```

## 4\. Create repository

`UserRepository.java`

java

```java
import org.springframework.data.mongodb.repository.MongoRepository;

public interface UserRepository
        extends MongoRepository<User, String> {

}
```

## 5\. Create REST Controller

`UserController.java`

java

```java
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/users")
public class UserController {

    private final UserRepository repository;

    public UserController(UserRepository repository) {
        this.repository = repository;
    }

    @PostMapping
    public User save(@RequestBody User user) {
        return repository.save(user);
    }

    @GetMapping
    public List<User> findAll() {
        return repository.findAll();
    }
}
```

## 6\. Test API

Start Spring Boot and test:

POST

http

```http
POST http://localhost:8080/users
Content-Type: application/json
```

json

```json
{
  "name": "John",
  "email": "john@gmail.com"
}
```

GET

http

```http
GET http://localhost:8080/users
```

## Important: Which embedded MongoDB setup do you need?

There are two different use cases:

- Embedded MongoDB for unit/integration tests: MongoDB starts automatically during tests and stops afterward.
- Embedded MongoDB for Spring Boot application runtime: MongoDB starts automatically when you run your Spring Boot application, without installing MongoDB separately.

The example above demonstrates Spring Data MongoDB, but its test-scoped dependency does not start an embedded server during normal application execution.

Do you want embedded MongoDB for runtime or only for JUnit tests? I can provide a complete working Spring Boot Maven project for either option.