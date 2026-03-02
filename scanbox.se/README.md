In normal slides, one should just be able to open `index.html` in a browser. 

This presentation however uses `three.js` in `flakplanering.js` to make an interactive 3D-visualization of flakplanering. 
Browsers block local js-scripts by default, so for the `three.js` part to work, one needs to serve `index.html` through a server, e.g. using

    python3 -m http.server
