const fs = require("fs");

function logReqRes(fileName) {
  return (req, res, next) => {
    if (req.path === "/favicon.ico") return res.end();
    const log = `${Date.now()} - ${req.method} ${req.path} ${req.ip}\n`;
    fs.appendFile(fileName, log, (err, data) => {
      if (err) return console.log("Error making log", err);
      next();
    });
  };
}

module.exports = { logReqRes };
