const express = require('express');
const fs = require('fs');
const path = require('path');


const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello World!');
});


app.get('/video', (req, res) => {

  const pathVideo = path.join(__dirname, 'video', 'SampleVideo_1280x720_1mb.mp4'); // Replace with your video file path]

  fs.stat(pathVideo, (err, stats) => {
    if (err) {
      console.error('An error occured when trying to get the video file.', err);
      res.sendStatus(500);
      return;
    }

    res.writeHead(200, {
      'Content-Type': 'video/mp4',
      'Content-Length': stats.size,
    });

    fs.createReadStream(pathVideo).pipe(res);
  });
});


app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});