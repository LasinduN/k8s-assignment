const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// Serve static files at root (for local) and /hello (for Ingress)
app.use('/hello', express.static(path.join(__dirname, 'public')));
app.use('/', express.static(path.join(__dirname, 'public')));

app.listen(port, () => {
  console.log(`App listening at http://localhost:${port}`);
});
