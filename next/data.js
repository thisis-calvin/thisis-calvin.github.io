/*
  All of the site's content lives here. Edit this file to update the page.

  Images: use a path like "photos/devcon-stage.jpg" for your own photos
  (put the file in the next/photos/ folder), or "yt:VIDEO_ID" to use a
  YouTube video's thumbnail.

  Anything marked PLACEHOLDER is waiting for Calvin's real content.
*/
window.SITE = {
  name: "calvin",
  headline: "i bring builders together, in every timezone.",
  intro:
    "Hackathons, conferences and curated gatherings for the Ethereum community, from Bengaluru to Brussels to Mumbai.",

  // PLACEHOLDER numbers for the hero receipt card.
  totals: [
    { label: "events run", value: "20+" },
    { label: "builders hosted", value: "50,000+" },
    { label: "countries", value: "9" },
  ],

  // Every pin on the map, in the order they happened.
  // thumb: which side of the pin its photo sits on (up, down, left, right).
  // chapter: "devfolio" | "ethglobal" | "devcon"
  places: [
    { city: "Bengaluru", country: "India", lat: 12.97, lon: 77.59, chapter: "devfolio", event: "ETHIndia 2022", thumb: "down", year: 2022, image: "yt:rWc1X9yA-wU", tape: "https://www.youtube.com/watch?v=rWc1X9yA-wU" },
    { city: "Bengaluru", country: "India", lat: 12.97, lon: 77.59, chapter: "devfolio", event: "ETHIndia 2023", year: 2023, image: "yt:S_KxidUhO7w", tape: "https://www.youtube.com/watch?v=S_KxidUhO7w" },
    { city: "Brussels", country: "Belgium", lat: 50.85, lon: 4.35, chapter: "ethglobal", event: "ETHGlobal Brussels", thumb: "up", year: 2024, image: "yt:Be1HQb4goco", tape: "https://www.youtube.com/watch?v=Be1HQb4goco" },
    { city: "San Francisco", country: "USA", lat: 37.77, lon: -122.42, chapter: "ethglobal", event: "ETHGlobal San Francisco", thumb: "left", year: 2024, image: "yt:V-3QRspj4jw", tape: "https://www.youtube.com/watch?v=V-3QRspj4jw" },
    { city: "Bangkok", country: "Thailand", lat: 13.75, lon: 100.5, chapter: "ethglobal", event: "ETHGlobal Bangkok", thumb: "down", year: 2024, image: "yt:WYS4V181S7g", tape: "https://www.youtube.com/watch?v=WYS4V181S7g" },
    { city: "Denver", country: "USA", lat: 39.74, lon: -104.99, chapter: "ethglobal", event: "Pragma Denver", thumb: "up", year: 2025, image: "yt:Ouml0A3UmLY", tape: "https://www.youtube.com/watch?v=Ouml0A3UmLY" },
    { city: "Taipei", country: "Taiwan", lat: 25.03, lon: 121.56, chapter: "ethglobal", event: "ETHGlobal Taipei", thumb: "right", year: 2025, image: "yt:pZ_m3o7EgA4", tape: "https://www.youtube.com/watch?v=pZ_m3o7EgA4" },
    { city: "Cannes", country: "France", lat: 43.55, lon: 7.01, chapter: "ethglobal", event: "ETHGlobal Cannes", thumb: "down", year: 2025, image: "yt:MVJNB3Q9HA0", tape: "https://www.youtube.com/watch?v=MVJNB3Q9HA0" },
    { city: "New York", country: "USA", lat: 40.71, lon: -74.0, chapter: "ethglobal", event: "ETHGlobal New York", thumb: "right", year: 2025, image: "yt:cmWCH391jZM", tape: "https://www.youtube.com/watch?v=cmWCH391jZM" },
    { city: "Mumbai", country: "India", lat: 19.08, lon: 72.88, chapter: "devcon", event: "Devcon 8", thumb: "left", year: 2026, image: "", tape: "" },
  ],

  chapters: [
    {
      id: "devfolio",
      number: "01",
      org: "Devfolio",
      url: "https://devfolio.co/",
      dates: "Aug 2022 – May 2024",
      caption: "GROWING INDIA'S BUILDERS.",
      role: "PLACEHOLDER role title",
      summary:
        "PLACEHOLDER: one or two lines on what you owned at Devfolio, e.g. running ETHIndia end to end and growing the hackathon community across India.",
      stats: [
        { label: "hackers at ETHIndia", value: "0,000" },
        { label: "hackathons", value: "00" },
        { label: "cities", value: "00" },
      ],
      did: [
        "PLACEHOLDER: what you did, line one.",
        "PLACEHOLDER: what you did, line two.",
        "PLACEHOLDER: what you did, line three.",
      ],
      cover: "yt:S_KxidUhO7w",
      highlights: [
        { title: "ETHIndia 2022", place: "Bengaluru", image: "yt:rWc1X9yA-wU", link: "https://www.youtube.com/watch?v=rWc1X9yA-wU" },
        { title: "ETHIndia 2023", place: "Bengaluru", image: "yt:S_KxidUhO7w", link: "https://www.youtube.com/watch?v=S_KxidUhO7w" },
      ],
    },
    {
      id: "ethglobal",
      number: "02",
      org: "ETHGlobal",
      url: "https://ethglobal.com/",
      dates: "Apr 2024 – Mar 2026",
      caption: "TAKING HACKATHONS GLOBAL.",
      role: "PLACEHOLDER role title",
      summary:
        "PLACEHOLDER: one or two lines on what you owned at ETHGlobal, e.g. the in-person events across Europe, the US and Asia.",
      stats: [
        { label: "events", value: "00" },
        { label: "hackers", value: "00,000" },
        { label: "continents", value: "3" },
      ],
      did: [
        "PLACEHOLDER: what you did, line one.",
        "PLACEHOLDER: what you did, line two.",
        "PLACEHOLDER: what you did, line three.",
      ],
      cover: "yt:MVJNB3Q9HA0",
      highlights: [
        { title: "ETHGlobal Brussels", place: "Brussels · 2024", image: "yt:Be1HQb4goco", link: "https://www.youtube.com/watch?v=Be1HQb4goco" },
        { title: "ETHGlobal San Francisco", place: "San Francisco · 2024", image: "yt:V-3QRspj4jw", link: "https://www.youtube.com/watch?v=V-3QRspj4jw" },
        { title: "ETHGlobal Bangkok", place: "Bangkok · 2024", image: "yt:WYS4V181S7g", link: "https://www.youtube.com/watch?v=WYS4V181S7g" },
        { title: "Pragma Denver", place: "Denver · 2025", image: "yt:Ouml0A3UmLY", link: "https://www.youtube.com/watch?v=Ouml0A3UmLY" },
        { title: "ETHGlobal Taipei", place: "Taipei · 2025", image: "yt:pZ_m3o7EgA4", link: "https://www.youtube.com/watch?v=pZ_m3o7EgA4" },
        { title: "ETHGlobal Cannes", place: "Cannes · 2025", image: "yt:MVJNB3Q9HA0", link: "https://www.youtube.com/watch?v=MVJNB3Q9HA0" },
        { title: "ETHGlobal New York", place: "New York · 2025", image: "yt:cmWCH391jZM", link: "https://www.youtube.com/watch?v=cmWCH391jZM" },
      ],
    },
    {
      id: "devcon",
      number: "03",
      org: "Ethereum Foundation · Devcon",
      url: "https://devcon.org/",
      dates: "May 2026 – now",
      caption: "HOSTING ETHEREUM'S FLAGSHIP.",
      role: "PLACEHOLDER role title, Devcon team",
      summary:
        "Devcon 8, 3 to 6 November 2026, Jio World Centre, Mumbai. PLACEHOLDER: a line on your part in it.",
      stats: [
        { label: "attendees", value: "00,000" },
        { label: "days", value: "4" },
        { label: "speakers", value: "000" },
      ],
      did: [
        "PLACEHOLDER: what you did, line one.",
        "PLACEHOLDER: what you did, line two.",
        "PLACEHOLDER: what you did, line three.",
      ],
      cover: "",
      highlights: [
        { title: "Devcon 8", place: "Mumbai · Nov 2026", image: "", link: "https://devcon.org/" },
      ],
    },
  ],

  // The photo wall. chapter and city drive the filters.
  // PLACEHOLDER: these use event video thumbnails until real photos arrive.
  photos: [
    { image: "yt:rWc1X9yA-wU", caption: "ETHIndia 2022", city: "Bengaluru", chapter: "devfolio", year: 2022 },
    { image: "yt:S_KxidUhO7w", caption: "ETHIndia 2023", city: "Bengaluru", chapter: "devfolio", year: 2023 },
    { image: "yt:Be1HQb4goco", caption: "ETHGlobal Brussels", city: "Brussels", chapter: "ethglobal", year: 2024 },
    { image: "yt:V-3QRspj4jw", caption: "ETHGlobal San Francisco", city: "San Francisco", chapter: "ethglobal", year: 2024 },
    { image: "yt:WYS4V181S7g", caption: "ETHGlobal Bangkok", city: "Bangkok", chapter: "ethglobal", year: 2024 },
    { image: "yt:Ouml0A3UmLY", caption: "Pragma Denver", city: "Denver", chapter: "ethglobal", year: 2025 },
    { image: "yt:pZ_m3o7EgA4", caption: "ETHGlobal Taipei", city: "Taipei", chapter: "ethglobal", year: 2025 },
    { image: "yt:MVJNB3Q9HA0", caption: "ETHGlobal Cannes", city: "Cannes", chapter: "ethglobal", year: 2025 },
    { image: "yt:cmWCH391jZM", caption: "ETHGlobal New York", city: "New York", chapter: "ethglobal", year: 2025 },
  ],

  before: { text: "Before all this: trading options at", org: "Morgan Stanley", url: "https://www.morganstanley.com/", dates: "2021 – 2022" },

  contact: [
    { label: "calvinjojis@gmail.com", url: "mailto:calvinjojis@gmail.com" },
    { label: "x.com/thisiscalvin_", url: "https://x.com/thisiscalvin_" },
    { label: "farcaster.xyz/thisiscalvin", url: "https://farcaster.xyz/thisiscalvin" },
  ],
  playlist: "https://open.spotify.com/embed/playlist/7FngXASkyENvc2Zg4t6MaB?utm_source=generator&theme=0",
};
