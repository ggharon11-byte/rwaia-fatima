const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000; // تقدر تغيّر البورت

// خليه يخدم الملفات الستاتيك (HTML + CSS + JS)
app.use(express.static(path.join(__dirname, '/')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 الموقع شغال على: http://localhost:${PORT}`);
});
