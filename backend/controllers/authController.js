const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const {
    createUser,
    findUserByEmail,
    saveRefreshToken
} = require("../models/userModel");

const {
    generateAccessToken,
    generateRefreshToken
} = require("../utils/jwt");



// Register

exports.register = async (req, res) => {

    const { name, email, password } = req.body;

    findUserByEmail(email, async (err, result) => {

        if (result.length > 0) {
            return res.status(400).json({
                message: "Email already exists"
            });
        }

        const hash = await bcrypt.hash(password, 10);

        createUser(name, email, hash, (err) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "User Registered Successfully"
            });

        });

    });

};



// Login

exports.login = (req, res) => {

    const { email, password } = req.body;

    findUserByEmail(email, async (err, result) => {

        if (result.length === 0) {

            return res.status(404).json({
                message: "User not found"
            });

        }

        const user = result[0];

        const match = await bcrypt.compare(
            password,
            user.password
        );

        if (!match) {

            return res.status(401).json({
                message: "Invalid Password"
            });

        }

        const accessToken =
            generateAccessToken(user);

        const refreshToken =
            generateRefreshToken(user);

        saveRefreshToken(
            refreshToken,
            user.id,
            () => {

                res.json({

                    accessToken,

                    refreshToken

                });

            });

    });

};



// Refresh Token

exports.refreshToken = (req, res) => {

    const { refreshToken } = req.body;

    if (!refreshToken) {

        return res.sendStatus(401);

    }

    jwt.verify(

        refreshToken,

        process.env.REFRESH_SECRET,

        (err, user) => {

            if (err) {

                return res.sendStatus(403);

            }

            const accessToken =
                generateAccessToken(user);

            res.json({

                accessToken

            });

        }

    );

};