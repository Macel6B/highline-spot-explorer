# Highline Spot Explorer

This project is an interactive web application that loads and displays potential highline locations in different states of México. The application demonstrates the use of asynchronous data fetching (AJAX), template rendering (Mustache), and basic interactive features like filtering and sorting. It was originally based on an older JavaScript course project, and has been enhanced to make it more complete and portfolio-ready.

## Live Demo
If hosted (for example using GitHub Pages), the application can be accessed at:

`https://youruser.github.io/project/`

Replace `youruser` with your GitHub username.

## About This Project

The application loads a JSON file (`data.json`) containing a list of highline spots. Each spot includes details such as name, location, possible line length, and possible height. Using jQuery and Mustache, the data is rendered dynamically into the page.

Features included in the enhanced version:
- Display of highline images and details
- Filtering spots by state or environment
- Sorting spots by attributes such as possible length or height
- Interactive elements (arrow controls for carousel)
- Example of loading JSON from a hosted file

## Technologies Used

The application uses:
- HTML and CSS for structure and styling
- jQuery for DOM manipulation and AJAX
- Mustache.js for rendering templates
- jQuery Cycle Plugin for animation
- `data.json` as the structured data source

## How to Run Locally

1. Clone or download this repository.
2. Ensure the following file structure:
   - `index.html`
   - `script.js`
   - `data.json`
   - `images/` (your images for each spot)
3. Open the project using a local server (for example XAMPP or GitHub Pages). Access the site via:
http://localhost/project/
4. Do not open the HTML file as a local file (`file://`) — this will block the AJAX request for the JSON file.

## JSON Structure Example

The data file (`data.json`) has the following example structure:

{
"spots": [
{
"name": "Volcan del Tezontle",
"state": "Edo. Mex",
"possibleLength": 500,
"possibleHeight": 100,
"environment": "mountain",
"image": "spot1.jpg"
},

## Future Enhancements

Possible future improvements could include:
- Adding filters for environment types
- Sorting spots by numerical attributes
- Allowing favorites stored in Local Storage
- Integrating a map view using a free mapping API

## License

This project is open source. Feel free to reuse or modify it.

