# BlackCombInc website starter

A responsive single-page portfolio built with HTML, CSS and vanilla JavaScript.

## Run it
1. Extract the ZIP.
2. Open `index.html` in a browser.
3. For local development, use VS Code Live Server or another local static server.

## Before publishing
- Replace the abstract artwork panels in `index.html` with the artist's actual digital artworks.
- Replace the sample artwork titles, categories and descriptions with the artist's real portfolio information.
- Add the artist's real name or preferred creative alias and update the artist biography.
- Update the copyright / establishment details if desired.
- In `js/script.js`, replace `YOUR_EMAIL_HERE` with the email address that should receive commission enquiries. The form opens a pre-filled email draft; it does not store submissions on a server.
- Add a favicon and social sharing image.
- Test the site on phones and desktop browsers.

## Replacing the artwork panels
The gallery uses `.art-visual` panels with CSS-generated abstract placeholder artwork. You can replace the contents of each `.art-visual` span in `index.html` with an image, for example:

`<img src="images/artwork-01.jpg" alt="Descriptive title of the artwork">`

Then add this CSS:

`.art-visual img { width:100%; height:100%; object-fit:cover; display:block; }`

The hero and artist portrait are also abstract CSS placeholders. Use the artist's own artwork or approved portrait photography there.

## Notes
The layout is an original BlackCombInc implementation informed by the requested editorial portfolio direction. It is not a copy of the reference site's branding or assets.
