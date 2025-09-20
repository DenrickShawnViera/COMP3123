var http = require("http");
var employeeModule = require("./Employee");

console.log("Lab 03 - NodeJs");

//Define Server Port
const port = process.env.PORT || 8081;

//Create Web Server using CORE API
const server = http.createServer((req, res) => {
    res.setHeader("Content-Type", "application/json");

    if (req.method !== 'GET') {
        res.statusCode = 405;
        return res.end(JSON.stringify({ error: http.STATUS_CODES[405] }));
    }

    if (req.url === '/') {
        res.setHeader("Content-Type", "text/html");
        return res.end("<h1>Welcome to Lab Exercise 03</h1>");
    }

    if (req.url === '/employee') {
        return res.end(JSON.stringify(employeeModule.getAllEmployees()));
    }

    if (req.url === '/employee/names') {
        return res.end(JSON.stringify(employeeModule.getEmployeeNames()));
    }

    if (req.url === '/employee/totalsalary') {
        return res.end(JSON.stringify(employeeModule.getTotalSalary()));
    }

    res.statusCode = 404;
    return res.end(JSON.stringify({ error: http.STATUS_CODES[404] }));
});

server.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});
