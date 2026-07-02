const db = require("../config/db");

const createUser = (name, email, password, callback) => {
    const sql =
        "INSERT INTO users(name,email,password) VALUES(?,?,?)";

    db.query(sql, [name, email, password], callback);
};

const findUserByEmail = (email, callback) => {
    const sql =
        "SELECT * FROM users WHERE email=?";

    db.query(sql, [email], callback);
};

const saveRefreshToken = (token, id, callback) => {
    const sql =
        "UPDATE users SET refreshToken=? WHERE id=?";

    db.query(sql, [token, id], callback);
};

module.exports = {
    createUser,
    findUserByEmail,
    saveRefreshToken
};