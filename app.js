require("dotenv").config();
const express = require("express");
const morgan = require("morgan");
const helmet = require("helmet");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const cookieParser = require("cookie-parser");

const app = express();

app.use(helmet());
app.use(morgan("dev"));
app.use(cors());
app.use(rateLimit());
app.use(express.json());
app.use(express.urlencoded());
app.use(cookieParser());

//middlewares
const { ApiResponse, CustomApiError } = require("./utils/index");
const notFound = require("./middlewares/notFound");
const errorHandler = require("./middlewares/errorHandler");

//routes
const authRoute = require("./routes/auth/auth.route");
const vendorRoute = require("./routes/vendor/vendor.route")
const categoryRoute = require("./routes/category/category.route")

app.get("/", (req, res) => {
  return res.status(200).json({
    message: "Server is working",
    status: 200,
    success: true,
  });
});

//health check server
app.get("/api/v1/health-check", (req, res) => {
  try {
    const data = {
      message: "server health is good",
      timestapms: new Date().toISOString(),
    };

    const reponse = new ApiResponse(200, data);

    return res.status(200).json(reponse);
  } catch (error) {
    console.log("Server Health in not Good", error.message);
    throw new Error("Server Health in not Good", error);
  }
});

//check error test
app.get("/api/v1/error-test", (req, res) => {
  try {
    const error = new CustomApiError(400, "Custom api error check");
    return res.status(400).json(error);
  } catch (error) {
    console.log("Failed to check error", error.message);
    throw new Error("Failed to check error", error);
  }
});

//routes handle
app.use("/api/v1", authRoute);
app.use("/api/v1", vendorRoute);
app.use("/api/v1", categoryRoute);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
