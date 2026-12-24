# Ex07 Smiley Drawing using HTML5 Canvas
## Date:03-12-2026
## AIM:
To design a web application to draw a smiley face using HTML5 Canvas and JavaScript.
## DESIGN STEPS:
### Step 1:
Create an HTML5 web page with a Canvas element for drawing the smiley face.

### Step 2:
Set the width and height of the Canvas and define its drawing area.

### Step 3:
Use JavaScript to obtain the Canvas context and draw the circular face using the arc() method.

### Step 4:
Use different colors and drawing methods to create the face, eyes, nose and smiling mouth.

### Step 5:
Use CSS to create an attractive webpage and properly align the Canvas.

### Step 6:
Validate the HTML and CSS code and execute the web application in Localhost.

## PROGRAM
 
    <!DOCTYPE html>
    <html lang="en">
    <head>
     <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Canvas Drawing App</title>
      <link rel="stylesheet" href="{% static 'canvas_app/style.css' %}" />
    </head>
    <body>
      <div class="app-container">
    <aside class="toolbar">
      <h2>Drawing App</h2>

      <div class="tool-group">
        <label class="group-title">Tools &amp; Shapes</label>
        <button class="tool-btn active" data-tool="brush">Brush</button>
        <button class="tool-btn" data-tool="line">Line</button>
        <button class="tool-btn" data-tool="rectangle">Rectangle</button>
        <button class="tool-btn" data-tool="circle">Circle</button>
        <button class="tool-btn" data-tool="eraser">Eraser</button>
      </div>

      <div class="tool-group">
        <label class="group-title" for="color-picker">Drawing Color</label>
        <div class="color-row">
          <input type="color" id="color-picker" value="#000000" />
          <div class="swatches">
            <span class="swatch active" style="background:#000000" data-color="#000000"></span>
            <span class="swatch" style="background:#ef4444" data-color="#ef4444"></span>
            <span class="swatch" style="background:#2563eb" data-color="#2563eb"></span>
            <span class="swatch" style="background:#16a34a" data-color="#16a34a"></span>
            <span class="swatch" style="background:#eab308" data-color="#eab308"></span>
          </div>
        </div>
      </div>

      <div class="tool-group">
        <label class="group-title" for="line-width">
          Line Width: <span id="width-val">4</span>px
        </label>
        <input type="range" id="line-width" min="1" max="30" value="4" />
      </div>

      <div class="tool-group">
        <label class="checkbox-row">
          <input type="checkbox" id="fill-shape" />
          <span>Fill Shapes</span>
        </label>
      </div>

      <div class="tool-group actions">
        <button id="clear-btn" class="action-btn danger">Clear Canvas</button>
        <button id="save-btn" class="action-btn primary">Save Image</button>
      </div>
    </aside>

    <main class="canvas-wrapper">
      <canvas id="drawing-canvas"></canvas>
    </main>
    </div>

    <script src="{% static 'canvas_app/script.js' %}"></script>
    </body>
    </html>



## OUTPUT

<img width="1220" height="728" alt="Screenshot 2026-12-10 103939" src="https://github.com/user-attachments/assets/e08bfc43-c549-4f25-b8fa-2d70dca22dcc" />


## RESULT
Thus the program for creating Smiley using HTML5 Canvas graphics is successfully executed.
