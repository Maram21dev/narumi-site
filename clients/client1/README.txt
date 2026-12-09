DIGITAL CONTACT CARD TEMPLATE
=============================

FILES
-----
index.html   = Page structure and the names of the page sections.
styles.css   = All visual design: colors, fonts, spacing, shapes and button styles.
script.js    = Profile details, social links, extra buttons, SVG icons and Save Contact behavior.

HOW TO PREVIEW
--------------
1. Extract the ZIP file.
2. Open the folder.
3. Double-click index.html to preview it in your browser.
4. Edit the files with VS Code or another text editor, then refresh the browser.

EDIT A CLIENT'S DETAILS
----------------------
Open script.js and edit the PROFILE object near the top:
- logoText       = letters shown in the logo square.
- name           = person's name.
- tagline        = small text above the name.
- description    = short introduction.
- footer         = small text at the bottom.
- locationTitle  = location button title.
- locationSubtitle = small location button subtitle.
- locationUrl    = paste the Google Maps share link.
- contact        = details downloaded when someone presses Save Contact.

ADD OR REMOVE SOCIAL BUTTONS
----------------------------
Find SOCIAL_LINKS in script.js.
Copy one object and paste it as a new item, separated by a comma.
Example:
{ name: "YouTube", url: "https://youtube.com/@yourname", icon: "globe" }

The icon name must exist in the ICONS object. If you are not sure which icon to use,
use "globe" as a simple fallback.

ADD ANOTHER WIDE BUTTON
-----------------------
Find EXTRA_LINKS in script.js.
Copy an object and change its name, URL and icon.
Use this for a professional account, portfolio, shop, booking page, WhatsApp, etc.
Remove an item to remove its button.

ADD A NEW VECTOR ICON
---------------------
Find ICONS in script.js.
Add a new entry using this pattern:
myIcon: '<svg viewBox="0 0 24 24"> ... SVG PATHS ... </svg>',

Then use icon: "myIcon" in SOCIAL_LINKS or EXTRA_LINKS.
SVG icons are vector graphics, so they remain sharp at any screen size.
You can paste SVG code exported from an icon editor. Keep it as one quoted JavaScript string.

CHANGE COLORS
-------------
Open styles.css and go to section 1: QUICK CUSTOMIZATION.
Edit the hex value after each variable. The comments explain where each color is used.
Examples:
--page-background = page outside the card.
--card-background = main card surface.
--primary-color = main dark accent and headings.
--secondary-color = soft accent purple.
--button-background = social button background.
--button-text = social button label color.
--location-background = location button background.
--location-text = location button text and icon.
--save-background = Save Contact button background.
--save-text = Save Contact button text and icon.

CHANGE THE LOGO TO AN IMAGE
--------------------------
In index.html, find:
<span class="logo-placeholder" id="logoText">N</span>

Replace it with:
<img class="logo-image" src="assets/logo.png" alt="Your brand logo">

Put your logo image inside the assets folder and name it logo.png.
For a transparent logo, PNG or SVG is usually suitable.

CHANGE BUTTON SHAPE AND SIZE
----------------------------
In styles.css, section 1:
--card-radius = roundness of the main card.
--button-radius = roundness of buttons.
--card-width = maximum card width.
--button-gap = space between social buttons.

IMPORTANT
---------
- Use full links beginning with https:// for social accounts and websites.
- The Save Contact button downloads a .vcf contact file.
- The Location button opens the location link in a new tab.
- This template does not need a framework or package installation.
- Google Fonts are optional; the page uses fallback fonts if the internet is unavailable.
