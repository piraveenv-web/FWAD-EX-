# Canvas Studio - Django Drawing Application

A beginner-friendly drawing website built with Django, HTML Canvas, CSS and JavaScript.

## Features
- Draw with the pencil tool using mouse, touch or stylus.
- Eraser tool.
- Choose any drawing colour.
- Change brush size.
- Undo the previous drawing action.
- Clear the canvas.
- Download artwork as a PNG image.
- Responsive layout for desktop and mobile.

## Requirements
- Python 3
- Django

## Run on Windows (PowerShell)

Open this folder in VS Code, then run:

```powershell
python -m pip install django
python manage.py migrate
python manage.py runserver
```

Open http://127.0.0.1:8000/ in your browser.

## Project structure

```text
DrawingApplication/
|-- manage.py
|-- DrawingProject/
|   |-- settings.py
|   |-- urls.py
|   `-- wsgi.py
`-- drawing/
    |-- views.py
    |-- templates/drawing/index.html
    `-- static/drawing/
        |-- style.css
        `-- app.js
```

## How it works
1. Django URL routing opens the home page.
2. The Django view renders the HTML template.
3. HTML creates the drawing interface and canvas.
4. CSS styles the toolbar and workspace.
5. JavaScript uses the Canvas API to draw, erase, undo, clear and download artwork.
