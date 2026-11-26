
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Flight data
const flightList = [
  {
    logoSrc: "https://beebom.com/wp-content/uploads/2018/12/Lufthansa-Logo.jpg",
    logoStyle: { height: "51px", margin: "22px 12px" },
    src: {
      country: "Algeria",
      iso3: "DZA",
      time: "2021-05-28T09:35:11.523Z",
      airline: "Kempegowda International"
    },
    dst: {
      country: "United States of America",
      iso3: "USA",
      time: "2021-05-28T11:22:27.523Z",
      airline: "Indira Gandhi International"
    },
    boarding: "17017",
    transfer: false,
    gates: 5,
    seat: "20A",
    price: "3000",
    class: "economy"
  },
  {
    logoSrc: "https://beebom.com/wp-content/uploads/2015/02/airline-logos-qatar-e1424574584611.png",
    logoStyle: { height: "26px", margin: "34px 16px" },
    src: {
      country: "Belgium",
      iso3: "BEL",
      time: "2021-05-28T09:35:11.523Z",
      airline: "Kempegowda International"
    },
    dst: {
      country: "Germany",
      iso3: "DEU",
      time: "2021-05-28T11:22:27.523Z",
      airline: "Indira Gandhi International"
    },
    boarding: "6930",
    transfer: true,
    gates: 8,
    seat: "10C",
    price: "2000",
    class: "business"
  },
  {
    logoSrc: "https://beebom.com/wp-content/uploads/2015/02/airline-logos-swiss.png",
    logoStyle: { height: "23px", margin: "41px 12px" },
    src: {
      country: "Maldives",
      iso3: "MDV",
      time: "2021-05-28T09:35:11.523Z",
      airline: "Kempegowda International"
    },
    dst: {
      country: "Namibia",
      iso3: "NAM",
      time: "2021-05-28T11:22:27.523Z",
      airline: "Indira Gandhi International"
    },
    boarding: "28956",
    transfer: true,
    gates: 3,
    seat: "13B",
    price: "100",
    class: "economy"
  },
  {
    logoSrc: "https://beebom.com/wp-content/uploads/2018/12/Singapore-Airlines-logo.jpg",
    logoStyle: { height: "46px", margin: "22px 15px" },
    src: {
      country: "Poland",
      iso3: "POL",
      time: "2021-05-28T09:35:11.523Z",
      airline: "Kempegowda International"
    },
    dst: {
      country: "Korea",
      iso3: "KOR",
      time: "2021-05-28T11:22:27.523Z",
      airline: "Indira Gandhi International"
    },
    boarding: "17285",
    transfer: false,
    gates: 3,
    seat: "3A",
    price: "200",
    class: "business"
  },
  {
    logoSrc: "https://beebom.com/wp-content/uploads/2018/12/Lufthansa-Logo.jpg",
    logoStyle: { height: "51px", margin: "22px 12px" },
    src: {
      country: "New Zealand",
      iso3: "NZL",
      time: "2021-05-28T09:35:11.523Z",
      airline: "Kempegowda International"
    },
    dst: {
      country: "Austria",
      iso3: "AUT",
      time: "2021-05-28T11:22:27.523Z",
      airline: "Indira Gandhi International"
    },
    boarding: "25654",
    transfer: true,
    gates: 5,
    seat: "8C",
    price: "150",
    class: "economy"
  },
  {
    logoSrc: "https://beebom.com/wp-content/uploads/2015/02/airline-logos-qatar-e1424574584611.png",
    logoStyle: { height: "26px", margin: "34px 16px" },
    src: {
      country: "South Africa",
      iso3: "ZAF",
      time: "2021-05-28T09:35:11.523Z",
      airline: "Kempegowda International"
    },
    dst: {
      country: "Denmark",
      iso3: "DNK",
      time: "2021-05-28T11:22:27.523Z",
      airline: "Indira Gandhi International"
    },
    boarding: "19993",
    transfer: false,
    gates: 8,
    seat: "9B",
    price: "2000",
    class: "economy"
  },
  {
    logoSrc: "https://beebom.com/wp-content/uploads/2015/02/airline-logos-swiss.png",
    logoStyle: { height: "23px", margin: "41px 12px" },
    src: {
      country: "Greece",
      iso3: "GRC",
      time: "2021-05-28T09:35:11.523Z",
      airline: "Kempegowda International"
    },
    dst: {
      country: "Luxembourg",
      iso3: "LUX",
      time: "2021-05-28T11:22:27.523Z",
      airline: "Indira Gandhi International"
    },
    boarding: "25094",
    transfer: true,
    gates: 6,
    seat: "22C",
    price: "700",
    class: "business"
  },
  {
    logoSrc: "https://beebom.com/wp-content/uploads/2018/12/Singapore-Airlines-logo.jpg",
    logoStyle: { height: "46px", margin: "22px 15px" },
    src: {
      country: "Rwanda",
      iso3: "RWA",
      time: "2021-05-28T09:35:11.523Z",
      airline: "Kempegowda International"
    },
    dst: {
      country: "Burkina Faso",
      iso3: "BFA",
      time: "2021-05-28T11:22:27.523Z",
      airline: "Indira Gandhi International"
    },
    boarding: "34848",
    transfer: false,
    gates: 7,
    seat: "16A",
    price: "2000",
    class: "economy"
  },
  {
    logoSrc: "https://beebom.com/wp-content/uploads/2015/02/airline-logos-qatar-e1424574584611.png",
    logoStyle: { height: "26px", margin: "34px 16px" },
    src: {
      country: "South Africa",
      iso3: "ZAF",
      time: "2021-05-28T09:35:11.523Z",
      airline: "Kempegowda International"
    },
    dst: {
      country: "Denmark",
      iso3: "DNK",
      time: "2021-05-28T11:22:27.523Z",
      airline: "Indira Gandhi International"
    },
    boarding: "19993",
    transfer: false,
    gates: 8,
    seat: "9B",
    price: "2000",
    class: "economy"
  }
];

// Environment variables
const JWT_SECRET = process.env.JWT_SECRET;
const ADMIN_USERNAME = process.env.ADMIN_USERNAME;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

if (!JWT_SECRET || !ADMIN_USERNAME || !ADMIN_PASSWORD) {
  throw new Error(
    "Missing required environment variables: JWT_SECRET, ADMIN_USERNAME, ADMIN_PASSWORD"
  );
}

// In-memory token for this demo
let TOKEN_VALUE = null;

// Login
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (
    username !== ADMIN_USERNAME ||
    password !== ADMIN_PASSWORD
  ) {
    return res.status(401).json({
      result: "wrong_pass"
    });
  }

  const token = jwt.sign(
    {
      sub: "user9876",
      permissions: "upload-photos"
    },
    JWT_SECRET,
    {
      issuer: "https://mytrustyapp.com",
      expiresIn: "1h"
    }
  );

  TOKEN_VALUE = token;

  return res.json({
    token,
    result: "success"
  });
});

// Authentication middleware
function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      result: "unauthorized"
    });
  }

  const token = authHeader.slice(7);

  if (!TOKEN_VALUE || token !== TOKEN_VALUE) {
    return res.status(401).json({
      result: "unauthorized"
    });
  }

  try {
    req.user = jwt.verify(token, JWT_SECRET, {
      issuer: "https://mytrustyapp.com"
    });

    return next();
  } catch (error) {
    TOKEN_VALUE = null;

    return res.status(401).json({
      result: "unauthorized"
    });
  }
}

// Logout
app.post("/logout", authenticate, (req, res) => {
  TOKEN_VALUE = null;

  return res.json({
    result: "success"
  });
});

// Username
app.get("/username", authenticate, (req, res) => {
  return res.json({
    username: ADMIN_USERNAME,
    result: "success"
  });
});

// Flight list with pagination
app.get("/list", authenticate, (req, res) => {
  const page = Number(req.query.page);
  const size = Number(req.query.size);

  if (
    !Number.isInteger(page) ||
    !Number.isInteger(size) ||
    page < 1 ||
    size < 1 ||
    size > 100
  ) {
    return res.status(400).json({
      result: "invalid_pagination"
    });
  }

  return res.json({
    total: flightList.length,
    result: flightList.slice(
      (page - 1) * size,
      page * size
    )
  });
});

// Health check
app.get("/", (req, res) => {
  return res.json({
    status: "ok",
    message: "Flight API is running"
  });
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Flight API is running on port ${PORT}`);
});
