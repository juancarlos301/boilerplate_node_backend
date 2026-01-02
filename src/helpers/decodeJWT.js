const { jwtDecode } = require('jwt-decode');

const decodeJWT = (req) => {
  let decoded = {};
  try {
    const { authorization } = req.headers;
    if (authorization) decoded = jwtDecode(authorization);
  } catch {}

  return decoded;
};

module.exports = { decodeJWT };
