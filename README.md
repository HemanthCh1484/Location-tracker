# Location Tracker – Survey Sample Map

A live map of survey samples from a Google Sheet. Each surveyor's samples appear as dots in their own colour. You can filter by AC, Taluka, Locality, Vendor, date, gender and age group, and draw a numbered route line for each surveyor. A location check flags samples taken at one spot, far from the locality, or with repeated coordinates. New rows in the sheet show up on the map within 30 seconds.

## Files

| File | What it is |
|---|---|
| `index.html` | The website (hosted on GitHub Pages) |
| `config.js` | Optional: the sheet link used for every visitor |
| `Code.gs` | Google Apps Script that reads the sheet and sends the data to the website |

## Connect your Google Sheet

1. Open the Google Sheet → **Extensions → Apps Script**.
2. Paste `Code.gs` into the editor. Set `SHEET_NAME` (the tab with the samples) and change `ACCESS_KEY` to a long random value.
3. **Deploy → New deployment → Web app**. Set Execute as: **Me** and Who has access: **Anyone**. Deploy and approve the prompt.
4. Copy the Web app URL (it ends in `/exec`).
5. Open the website, click **Connect sheet**, and paste the URL and the access key. These are saved in that browser only.

Without a connection the site shows demo data.

After changing `Code.gs`, go to **Deploy → Manage deployments → Edit → Version: New version → Deploy** to keep the same URL.

## Columns it looks for

The site matches column headers by name, for example *Date, Time Stamp, AC Name, Taluka, Locality, Vendor Name or Company, Surveyor Name, Geo Location or Location (or Latitude + Longitude), Age Group, Gender, Occupation*. If a header isn't recognised, add it under `CONFIG.columns` near the top of the script in `index.html`, for example `surveyor: 'Name of Surveyor'`.

## Privacy

The data link answers only requests that carry the access key. If the repository is public, don't put the key in `config.js`; use the **Connect sheet** button instead.
