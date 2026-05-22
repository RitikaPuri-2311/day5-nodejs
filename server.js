const express =
  require("express");

const swaggerUi =
  require("swagger-ui-express");

const swaggerSpec =
  require("./swagger");

const usersRouter =
  require("./routes/users.router");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {

  res.send("API Running");

});

app.use(

  "/api-docs",

  swaggerUi.serve,

  swaggerUi.setup(swaggerSpec)
);

app.use(

  "/api/users",

  usersRouter
);

app.listen(3000, () => {

  console.log(
    "Server running on port 3000"
  );

});