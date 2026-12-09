/* ==========================================================
   1. CLIENT PROFILE — CHANGE THESE DETAILS FOR EACH WEBSITE
   Keep the text inside quotes. Do not remove commas between items.
   ========================================================== */

const PROFILE = {
  name: "Print Wave", // Main name shown on the page
  footer: "Made by", // Small footer text

  locationTitle: "My Location", // Main text on the location button
  locationSubtitle: "Come say hello", // Small text under the location title
  locationUrl: "https://maps.app.goo.gl/UmNwE9uVwPpfWF2h9", // Paste the client's Google Maps location link here

  contact: {
    fullName: "Print Wave", // Name saved in the phone contact
    phone: "+213772402082", // Phone number saved in the contact
    email: "printwave11@gmail.com", // Email saved in the contact
    instagram: "https://www.instagram.com/print_wave__?dmpr=dHdpdmpuMHl0dm00", // Instagram profile link saved in the contact; use "" if none
    organization: "Print Wave", // Company or brand name saved in the contact
  },
};

/* ==========================================================
   2. SOCIAL BUTTONS — ADD OR REMOVE BUTTONS HERE
   Add a new object between { } and separate objects with commas.
   icon must match an icon name in the ICONS list below.
   ========================================================== */

const SOCIAL_LINKS = [
  {
    name: "Instagram",
    url: "https://www.instagram.com/print_wave__?dmpr=dHdpdmpuMHl0dm00",
    icon: "instagram",
  }, // Instagram profile button
  { name: "Email", url: "mailto:printwave11@gmail.com", icon: "email" }, // Email profile button
  {
    name: "phone",
    url: "tel:+213772402082",
    icon: "phone",
  }, // Phone profile button
  { name: "TikTok", url: "https://tiktok.com/@print_wave_?_r=1&_t=ZS-9BsA1dCRKpF", icon: "tiktok"
  }, // TikTok profile button
];

/* ==========================================================
   3. EXTRA BUTTONS — OPTIONAL
   Use this for a professional account, portfolio, booking page,
   shop, WhatsApp, or any other link. Delete an item to remove it.
   ========================================================== */
const EXTRA_LINKS = [];

/* ==========================================================
   4. VECTOR ICONS — INLINE SVG
   These are vector drawings, so they stay sharp at every size.
   Add a new icon here if you want to use another icon name above.
   ========================================================== */

const ICONS = {
  instagram:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none"/></svg>', // Instagram camera icon
  facebook:
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8h3.4z"/></svg>', // Facebook letter icon
  email:
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>', // Email envelope icon
  phone:
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2z"/></svg>', // Phone icon
  linkedin:
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5.2 3.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM3.5 9h3.4v11.5H3.5zM9 9h3.2v1.6h.1a3.5 3.5 0 0 1 3.2-1.8c3.4 0 4 2.2 4 5.1v6.6h-3.4v-5.9c0-1.4 0-3.1-1.9-3.1s-2.1 1.5-2.1 3v6H9z"/></svg>', // LinkedIn letters icon
  tiktok:
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 3c.2 2 1.3 3.2 3.4 3.3v3.2a8 8 0 0 1-3.4-.9v6.5a6.1 6.1 0 1 1-6.1-6.1c.4 0 .8 0 1.2.1v3.4a2.8 2.8 0 1 0 1.5 2.5V3z"/></svg>', // TikTok music note icon
  globe:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>', // Website or globe icon
  briefcase:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2"/></svg>', // Professional account or work icon
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.5"/></svg>', // Location pin icon
  contact:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2.2"/><path d="M5.8 16c.7-2.1 5.7-2.1 6.4 0M15 9h3M15 13h3"/></svg>', // Contact card icon
};

/* ==========================================================
   5. PAGE SETUP — YOU USUALLY DON'T NEED TO EDIT THIS PART
   It takes the information above and puts it into the page.
   ========================================================== */

document.title = `${PROFILE.name} | Contact Card`; // Updates the browser tab title
document.getElementById("profileName").textContent = PROFILE.name; // Shows the person's name
document.getElementById("profileTagline").textContent = PROFILE.tagline; // Shows the small top label
document.getElementById("profileDescription").textContent = PROFILE.description; // Shows the short introduction
// Create the Narumi branding link in the footer
const footerText = document.getElementById("footerText");
footerText.textContent = PROFILE.footer + " ";

const narumiLink = document.createElement("a");
narumiLink.href = "https://narumi-site.pages.dev";
narumiLink.target = "_blank";
narumiLink.rel = "noopener noreferrer";
narumiLink.textContent = "Narumi";

footerText.appendChild(narumiLink); // Shows footer text
document.getElementById("locationTitle").textContent = PROFILE.locationTitle; // Sets location button title
document.getElementById("locationSubtitle").textContent =
  PROFILE.locationSubtitle; // Sets location button subtitle
document.getElementById("locationButton").href = PROFILE.locationUrl; // Sets the Google Maps or location URL

/* ==========================================================
   6. CREATE SOCIAL BUTTONS AUTOMATICALLY
   Every item in SOCIAL_LINKS becomes one clickable button.
   ========================================================== */

const socialContainer = document.getElementById("socialButtons"); // Finds the social buttons area

SOCIAL_LINKS.forEach((social) => {
  // Repeats once for every social link object
  const button = document.createElement("a"); // Creates a clickable link
  button.className = "social-button"; // Applies the social button design
  button.href = social.url; // Sets the destination URL
  button.target = "_blank"; // Opens the social page in a new tab
  button.rel = "noopener noreferrer"; // Adds a security setting for new tabs

  const icon = document.createElement("span"); // Creates the icon wrapper
  icon.className = "social-icon"; // Applies icon size and color
  icon.innerHTML = ICONS[social.icon] || ICONS.globe; // Adds the selected SVG icon, or a globe if not found

  const label = document.createElement("span"); // Creates the button label
  label.className = "social-label"; // Applies label styling
  label.textContent = social.name; // Sets the visible button name

  button.append(icon, label); // Places icon and label inside the button
  socialContainer.appendChild(button); // Adds the finished button to the page
});

/* ==========================================================
   7. CREATE OPTIONAL EXTRA BUTTONS
   Every item in EXTRA_LINKS becomes a wide button.
   ========================================================== */

const extraContainer = document.getElementById("extraButtons"); // Finds the extra buttons area

EXTRA_LINKS.forEach((extra) => {
  // Repeats for every optional extra link
  const button = document.createElement("a"); // Creates a clickable link
  button.className = "extra-link"; // Applies the extra button design
  button.href = extra.url; // Sets the destination URL
  button.target = "_blank"; // Opens the link in a new tab
  button.rel = "noopener noreferrer"; // Adds a security setting for new tabs

  const icon = document.createElement("span"); // Creates the icon wrapper
  icon.className = "social-icon"; // Reuses the same icon styling
  icon.innerHTML = ICONS[extra.icon] || ICONS.globe; // Adds the selected vector icon

  const label = document.createElement("span"); // Creates the visible label
  label.className = "social-label"; // Reuses social label styling
  label.textContent = extra.name; // Sets the extra button name

  const arrow = document.createElement("span"); // Creates a small arrow
  arrow.className = "action-arrow"; // Reuses the arrow styling
  arrow.textContent = "↗"; // Displays the arrow character

  button.append(icon, label, arrow); // Places icon, label and arrow inside the button
  extraContainer.appendChild(button); // Adds the finished button to the page
});

/* ==========================================================
   8. SET ACTION BUTTON ICONS
   Reads the data-icon value from each icon placeholder.
   ========================================================== */

document.querySelectorAll("[data-icon]").forEach((iconElement) => {
  // Finds every action icon placeholder
  const iconName = iconElement.dataset.icon; // Reads its icon name from HTML
  iconElement.innerHTML = ICONS[iconName] || ICONS.globe; // Inserts the matching SVG icon
});

/* ==========================================================
   9. SAVE CONTACT — DOWNLOADS A VCARD FILE
   Edit the contact details in PROFILE.contact at the top.
   ========================================================== */

document.getElementById("saveContactButton").addEventListener("click", () => {
  // Runs when Save Contact is clicked
  const contact = PROFILE.contact; // Gets the contact details from the profile settings

  const escapeVCard = (value = "") =>
    String(value)
      .replace(/\\/g, "\\\\")
      .replace(/\n/g, "\\n")
      .replace(/,/g, "\\,")
      .replace(/;/g, "\\;"); // Escapes special characters for vCard format

  const vCard = [
    // Builds the contact file line by line
    "BEGIN:VCARD", // Starts the vCard file
    "VERSION:3.0", // Sets a widely supported vCard version
    `FN:${escapeVCard(contact.fullName)}`, // Adds the full name
    `ORG:${escapeVCard(contact.organization)}`, // Adds the company or brand
    `TEL;TYPE=CELL,VOICE:${escapeVCard(contact.phone)}`,
`EMAIL:${escapeVCard(contact.email)}`,

// Add Instagram profile
contact.instagram
  ? `X-SOCIALPROFILE;TYPE=instagram:${escapeVCard(contact.instagram)}`
  : "",

// Backup Instagram link in the contact notes
contact.instagram
  ? `NOTE:Instagram: ${escapeVCard(contact.instagram)}`
  : "",

contact.website ? `URL:${escapeVCard(contact.website)}` : "",
    "END:VCARD", // Ends the vCard file
  ]
    .filter(Boolean)
    .join("\r\n"); // Removes empty lines and joins the content correctly

  const file = new Blob([vCard], { type: "text/vcard;charset=utf-8" }); // Creates a downloadable contact file
  const fileUrl = URL.createObjectURL(file); // Creates a temporary URL for the file
  const downloadLink = document.createElement("a"); // Creates a temporary download link
  downloadLink.href = fileUrl; // Points the link to the contact file
  downloadLink.download = `${contact.fullName.trim().replace(/\s+/g, "-") || "contact"}.vcf`; // Names the downloaded file
  document.body.appendChild(downloadLink); // Adds the temporary link to the page
  downloadLink.click(); // Starts the download
  downloadLink.remove(); // Removes the temporary link
  URL.revokeObjectURL(fileUrl); // Releases the temporary file URL
});
