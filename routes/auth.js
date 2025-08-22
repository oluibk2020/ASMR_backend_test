const express = require("express");
const router = express.Router();

//import prisma
const prisma = require("../lib/prisma");

//import joi
const userSchema = require("../joischema/userSchema");
const argon2 = require("argon2");

//import jwt
const jwt = require("jsonwebtoken");

const config = require("config");

router.post("/login", async (req, res, next) => {
  try {
    //user validation of inputs using Joi
    const valResult = userSchema.loginVal.validate(req.body, {
      abortEarly: false,
    });

    if (valResult.error) {
      return res.status(400).send(valResult.error.details);
    }

    const { email, password } = req.body;

    //check if a user exists
    const userExists = await prisma.user.findUnique({
      where: {
        email: email,
      },
    });

    if (!userExists) {
      return res.status(400).json({
        message: "This email does not exist on our server",
      });
    }
        
    //compare hash with new password hashed
    const validPwd = await argon2.verify(userExists.password, password);

    if (!validPwd) {
      return res.status(400).json({
        message: "Incorrect password",
      });
    }
        
    //create a token
    const payLoad = {
      sub: userExists.id,
      email: userExists.email,
      isAdmin: userExists.isAdmin
    };

    const jwtOptions = {
      expiresIn: "1d",
    };

    const token = jwt.sign(payLoad, config.get("jwtSecret") , jwtOptions);

    return res.status(200).json({
      access_token: token
    });

  } catch (error) {
    next(error);
  }
});

module.exports = router;
