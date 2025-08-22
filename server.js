const express = require("express");
const app = express();
const config = require("config");
const port = config.get("port") || 5000;
const cors = require("cors");


const path = require("path");
//serving of static asset to the client
app.use("/public", express.static(path.join(__dirname, "public")));

//cors middleware
app.use(cors());

//body parser
app.use(express.json());


//import files
const error = require("./middleware/error");
const category = require("./routes/category");
const user = require("./routes/user");
const auth = require("./routes/auth");
const project = require("./routes/project");
const profile = require("./routes/profile");



//define main routes
app.use("/category", category);
app.use("/user", user);
app.use("/auth", auth);
app.use("/project", project);
app.use("/profile", profile);



//error middleware
app.use(error);

app.listen(port, () => console.log(`${config.get("appName")} listening on port ${port}!`));
//body parser middleware
