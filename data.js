/*
 * data.js — every title on the site lives here. Edit this file to add or fix titles.
 *
 * Fan-made, unofficial. Dates are US release dates ("day" precision) unless
 * `precision: "month"` is set. Last checked against public sources: December 2026.
 *
 * Fields per title
 *   id         unique slug
 *   phase      1–6 (matches a phase below)
 *   title      display name
 *   type       "movie" | "series"
 *   format     optional extra label, e.g. "Special"
 *   season     optional season number (series only)
 *   date       "YYYY-MM-DD" (or "YYYY-MM" with precision "month")
 *   story      rough in-universe order (1 = earliest). Approximate — see README.
 *   summary    one spoiler-free line
 *   check      optional note: something I am not 100% sure about
 *   tmdb       filled in by scripts/fetch-images.mjs (id, poster, backdrop).
 *              Optional hints for the script: q (search text), y (year), kind ("movie"|"tv")
 *
 * Do NOT put API keys in this file. Only image *paths* are stored here.
 */
window.MCU_DATA = {
  "meta": {
    "lastChecked": "2026-12",
    "imageBase": "https://image.tmdb.org/t/p/"
  },
  "sagas": [
    { "id": "infinity", "name": "The Infinity Saga", "phases": "Phases 1–3", "blurb": "Where it all begins: a handful of heroes, one big idea, and a decade-long road to a single showdown." },
    { "id": "multiverse", "name": "The Multiverse Saga", "phases": "Phases 4–6", "blurb": "The map breaks open. New heroes, new worlds, and streaming joins the story." }
  ],
  "phases": [
    { "id": 1, "saga": "infinity", "name": "Phase One", "tagline": "Assemble", "years": "2008–2012", "blurb": "A weapons maker, a scientist, a god, a soldier out of time. Six films that prove a shared universe can work.", "theme": { "bg": "#1c0c0c", "accent": "#ff5a47" }, "backdropFrom": "iron-man" },
    { "id": 2, "saga": "infinity", "name": "Phase Two", "tagline": "Fallout", "years": "2013–2015", "blurb": "The world after the battle. Heroes deal with the damage, and the galaxy gets a lot bigger.", "theme": { "bg": "#0b1824", "accent": "#4cc2ff" }, "backdropFrom": "guardians-of-the-galaxy" },
    { "id": 3, "saga": "infinity", "name": "Phase Three", "tagline": "Collision", "years": "2016–2019", "blurb": "New faces, bigger stakes, and every storyline pulled toward one enormous finish.", "theme": { "bg": "#170f2c", "accent": "#b988ff" }, "backdropFrom": "avengers-endgame" },
    { "id": 4, "saga": "multiverse", "name": "Phase Four", "tagline": "Many Doors", "years": "2021–2022", "blurb": "A fresh start on a wider map. Streaming series sit side by side with the films for the first time.", "theme": { "bg": "#0a1f1b", "accent": "#3ff0b4" }, "backdropFrom": "shang-chi" },
    { "id": 5, "saga": "multiverse", "name": "Phase Five", "tagline": "Fault Lines", "years": "2023–2025", "blurb": "Timelines fray, teams reform, and the series get more adult, more animated and more varied.", "theme": { "bg": "#261505", "accent": "#ffab3d" }, "backdropFrom": "deadpool-wolverine" },
    { "id": 6, "saga": "multiverse", "name": "Phase Six", "tagline": "Convergence", "years": "2025–2027", "blurb": "The road to the saga's finale. Some of this chapter hasn't happened yet, so dates can still move.", "theme": { "bg": "#210a1e", "accent": "#ff55a8" }, "backdropFrom": "the-fantastic-four-first-steps" }
  ],
  "titles": [
    { "id": "iron-man", "phase": 1, "title": "Iron Man", "type": "movie", "date": "2008-05-02", "story": 3, "summary": "A brilliant, arrogant weapons maker builds a suit of armor and rethinks his life." },
    { "id": "the-incredible-hulk", "phase": 1, "title": "The Incredible Hulk", "type": "movie", "date": "2008-06-13", "story": 5, "summary": "Scientist Bruce Banner stays on the run while he searches for a way to control what he becomes." },
    { "id": "iron-man-2", "phase": 1, "title": "Iron Man 2", "type": "movie", "date": "2010-05-07", "story": 4, "summary": "Going public comes at a price, and governments and rivals all want Tony Stark's technology." },
    { "id": "thor", "phase": 1, "title": "Thor", "type": "movie", "date": "2011-05-06", "story": 6, "summary": "A proud warrior is cast out of his realm and has to learn what it takes to be worthy." },
    { "id": "captain-america-the-first-avenger", "phase": 1, "title": "Captain America: The First Avenger", "type": "movie", "date": "2011-07-22", "story": 1, "summary": "A frail volunteer in 1940s America becomes the hope of a world at war." },
    { "id": "the-avengers", "phase": 1, "title": "The Avengers", "type": "movie", "date": "2012-05-04", "story": 7, "summary": "Earth's most unlikely heroes are pulled together to stop an invasion none of them can face alone." },

    { "id": "iron-man-3", "phase": 2, "title": "Iron Man 3", "type": "movie", "date": "2013-05-03", "story": 9, "summary": "Stripped of his comforts, Tony Stark takes on a threat that hits very close to home." },
    { "id": "thor-the-dark-world", "phase": 2, "title": "Thor: The Dark World", "type": "movie", "date": "2013-11-08", "story": 8, "summary": "An ancient enemy awakens, and the Nine Realms are suddenly at risk." },
    { "id": "captain-america-the-winter-soldier", "phase": 2, "title": "Captain America: The Winter Soldier", "type": "movie", "date": "2014-04-04", "story": 10, "summary": "Steve Rogers adjusts to the modern world just as a shadowy conspiracy tightens its grip." },
    { "id": "guardians-of-the-galaxy", "phase": 2, "title": "Guardians of the Galaxy", "type": "movie", "date": "2014-08-01", "story": 11, "summary": "A scavenger and a band of outcasts fight over a mysterious orb that everyone in space wants." },
    { "id": "avengers-age-of-ultron", "phase": 2, "title": "Avengers: Age of Ultron", "type": "movie", "date": "2015-05-01", "story": 13, "summary": "The team faces a threat born from their own attempt to protect the world." },
    { "id": "ant-man", "phase": 2, "title": "Ant-Man", "type": "movie", "date": "2015-07-17", "story": 14, "summary": "A small-time thief gets a second chance, and a suit that lets him shrink." },

    { "id": "captain-america-civil-war", "phase": 3, "title": "Captain America: Civil War", "type": "movie", "date": "2016-05-06", "story": 15, "summary": "A disagreement over oversight splits the team and tests old friendships." },
    { "id": "doctor-strange", "phase": 3, "title": "Doctor Strange", "type": "movie", "date": "2016-11-04", "story": 19, "summary": "A gifted surgeon loses everything, then looks for healing in a hidden world of magic." },
    { "id": "guardians-of-the-galaxy-vol-2", "phase": 3, "title": "Guardians of the Galaxy Vol. 2", "type": "movie", "date": "2017-05-05", "story": 12, "summary": "The Guardians try to stay together as a family while a piece of the past catches up with them." },
    { "id": "spider-man-homecoming", "phase": 3, "title": "Spider-Man: Homecoming", "type": "movie", "date": "2017-07-07", "story": 18, "summary": "A teenager juggles high school and his first real taste of being a hero.", "check": "Distributed by Sony Pictures, which is why it can be harder to find on Disney+." },
    { "id": "thor-ragnarok", "phase": 3, "title": "Thor: Ragnarok", "type": "movie", "date": "2017-11-03", "story": 20, "summary": "Stranded on a distant junk planet, Thor races to get home before his world falls." },
    { "id": "black-panther", "phase": 3, "title": "Black Panther", "type": "movie", "date": "2018-02-16", "story": 17, "summary": "The new king of a hidden, high-tech nation must decide what kind of ruler to be." },
    { "id": "avengers-infinity-war", "phase": 3, "title": "Avengers: Infinity War", "type": "movie", "date": "2018-04-27", "story": 22, "summary": "Heroes across the galaxy unite against a threat that has been gathering for years." },
    { "id": "ant-man-and-the-wasp", "phase": 3, "title": "Ant-Man and the Wasp", "type": "movie", "date": "2018-07-06", "story": 21, "summary": "Scott Lang is drawn into a mission with his mentors that is all about getting small and moving fast." },
    { "id": "captain-marvel", "phase": 3, "title": "Captain Marvel", "type": "movie", "date": "2019-03-08", "story": 2, "summary": "A pilot with lost memories learns who she is in the middle of a war between alien empires." },
    { "id": "avengers-endgame", "phase": 3, "title": "Avengers: Endgame", "type": "movie", "date": "2019-04-26", "story": 23, "summary": "The surviving heroes make one last, desperate attempt to set things right." },
    { "id": "spider-man-far-from-home", "phase": 3, "title": "Spider-Man: Far From Home", "type": "movie", "date": "2019-07-02", "story": 28, "summary": "A school trip across Europe goes sideways when a new threat appears.", "check": "Distributed by Sony Pictures." },

    { "id": "wandavision", "phase": 4, "title": "WandaVision", "type": "series", "date": "2021-01-15", "story": 26, "summary": "A cozy suburban sitcom is not quite what it seems." },
    { "id": "the-falcon-and-the-winter-soldier", "phase": 4, "title": "The Falcon and the Winter Soldier", "type": "series", "date": "2021-03-19", "story": 27, "summary": "Two friends of a legendary hero wrestle with his legacy in an uneasy world." },
    { "id": "loki-s1", "phase": 4, "title": "Loki", "type": "series", "season": 1, "date": "2021-06-09", "story": 24, "summary": "Caught by a mysterious bureaucracy, a god of mischief is handed a choice.", "tmdb": { "q": "Loki", "y": 2021 } },
    { "id": "black-widow", "phase": 4, "title": "Black Widow", "type": "movie", "date": "2021-07-09", "story": 16, "summary": "Natasha Romanoff confronts the parts of her past she never closed." },
    { "id": "what-if-s1", "phase": 4, "title": "What If...?", "type": "series", "season": 1, "date": "2021-08-11", "story": 25, "summary": "Animated tales that tweak key moments of the saga and ask how things might have gone differently.", "tmdb": { "q": "What If...?", "y": 2021 } },
    { "id": "shang-chi", "phase": 4, "title": "Shang-Chi and the Legend of the Ten Rings", "type": "movie", "date": "2021-09-03", "story": 29, "summary": "A valet in San Francisco is pulled back into the family he ran away from." },
    { "id": "eternals", "phase": 4, "title": "Eternals", "type": "movie", "date": "2021-11-05", "story": 30, "summary": "Immortal beings who have quietly watched over humanity step out of the shadows." },
    { "id": "hawkeye", "phase": 4, "title": "Hawkeye", "type": "series", "date": "2021-11-24", "story": 31, "summary": "Clint Barton just wants to be home for the holidays. The city has other plans." },
    { "id": "spider-man-no-way-home", "phase": 4, "title": "Spider-Man: No Way Home", "type": "movie", "date": "2021-12-17", "story": 32, "summary": "When his identity is exposed, Peter Parker asks for help and it goes wrong.", "check": "Distributed by Sony Pictures." },
    { "id": "moon-knight", "phase": 4, "title": "Moon Knight", "type": "series", "date": "2022-03-30", "story": 33, "summary": "A gift-shop employee wakes up to gaps in his memory and a dangerous voice in his head." },
    { "id": "doctor-strange-in-the-multiverse-of-madness", "phase": 4, "title": "Doctor Strange in the Multiverse of Madness", "type": "movie", "date": "2022-05-06", "story": 34, "summary": "Stephen Strange meets a teenager who is being hunted across realities." },
    { "id": "ms-marvel", "phase": 4, "title": "Ms. Marvel", "type": "series", "date": "2022-06-08", "story": 35, "summary": "A teenage superhero fan discovers she has powers of her own." },
    { "id": "thor-love-and-thunder", "phase": 4, "title": "Thor: Love and Thunder", "type": "movie", "date": "2022-07-08", "story": 36, "summary": "Thor's search for peace is interrupted by a killer who hunts gods." },
    { "id": "she-hulk", "phase": 4, "title": "She-Hulk: Attorney at Law", "type": "series", "date": "2022-08-18", "story": 37, "summary": "A lawyer navigates courtrooms, dating and some very sudden superpowers." },
    { "id": "werewolf-by-night", "phase": 4, "title": "Werewolf by Night", "type": "series", "format": "Special", "date": "2022-10-07", "story": 38, "summary": "A black-and-white monster hunt at a gathering of rival hunters.", "tmdb": { "kind": "movie" } },
    { "id": "black-panther-wakanda-forever", "phase": 4, "title": "Black Panther: Wakanda Forever", "type": "movie", "date": "2022-11-11", "story": 39, "summary": "Wakanda grieves while outside powers start to move in." },
    { "id": "guardians-holiday-special", "phase": 4, "title": "The Guardians of the Galaxy Holiday Special", "type": "series", "format": "Special", "date": "2022-11-25", "story": 40, "summary": "The Guardians attempt a very strange, very festive plan to cheer up a friend.", "tmdb": { "kind": "movie" } },

    { "id": "ant-man-and-the-wasp-quantumania", "phase": 5, "title": "Ant-Man and the Wasp: Quantumania", "type": "movie", "date": "2023-02-17", "story": 41, "summary": "Scott Lang and his family are pulled into a world far smaller than the smallest." },
    { "id": "guardians-of-the-galaxy-vol-3", "phase": 5, "title": "Guardians of the Galaxy Vol. 3", "type": "movie", "date": "2023-05-05", "story": 42, "summary": "The Guardians rally to protect one of their own." },
    { "id": "secret-invasion", "phase": 5, "title": "Secret Invasion", "type": "series", "date": "2023-06-21", "story": 43, "summary": "Nick Fury investigates a quiet infiltration by shapeshifters." },
    { "id": "loki-s2", "phase": 5, "title": "Loki", "type": "series", "season": 2, "date": "2023-10-05", "story": 44, "summary": "Loki's fight to fix the timeline gets personal.", "check": "Premiered the evening of Oct 5 US Pacific time, so some sources list Oct 6.", "tmdb": { "q": "Loki", "y": 2021 } },
    { "id": "the-marvels", "phase": 5, "title": "The Marvels", "type": "movie", "date": "2023-11-10", "story": 45, "summary": "Three heroes keep swapping places whenever they use their powers." },
    { "id": "what-if-s2", "phase": 5, "title": "What If...?", "type": "series", "season": 2, "date": "2023-12-22", "story": 46, "summary": "More animated alternate histories, with fresh twists on familiar faces.", "tmdb": { "q": "What If...?", "y": 2021 } },
    { "id": "echo", "phase": 5, "title": "Echo", "type": "series", "date": "2024-01-09", "story": 47, "summary": "Maya Lopez returns to her hometown and faces the family ties she left behind." },
    { "id": "x-men-97", "phase": 5, "title": "X-Men '97", "type": "series", "date": "2024-03-20", "story": 48, "summary": "The mutant team returns in a bold animated continuation of the 1990s classic.", "check": "Marvel hasn't given it an official phase number in every source; Disney+ files it under Phase Five.", "tmdb": { "q": "X-Men '97", "y": 2024 } },
    { "id": "deadpool-wolverine", "phase": 5, "title": "Deadpool & Wolverine", "type": "movie", "date": "2024-07-26", "story": 49, "summary": "A loudmouth mercenary and a reluctant legend team up for an unlikely mission." },
    { "id": "agatha-all-along", "phase": 5, "title": "Agatha All Along", "type": "series", "date": "2024-09-18", "story": 50, "summary": "A powerful witch is drawn onto a legendary road that tests everyone who walks it." },
    { "id": "what-if-s3", "phase": 5, "title": "What If...?", "type": "series", "season": 3, "date": "2024-12-22", "story": 51, "summary": "The animated anthology's final season, with more wild alternate timelines.", "tmdb": { "q": "What If...?", "y": 2021 } },
    { "id": "your-friendly-neighborhood-spider-man-s1", "phase": 5, "title": "Your Friendly Neighborhood Spider-Man", "type": "series", "season": 1, "date": "2025-01-29", "story": 52, "summary": "Peter Parker's earliest days in the suit, in a stylish animated take.", "tmdb": { "q": "Your Friendly Neighborhood Spider-Man", "y": 2025 } },
    { "id": "captain-america-brave-new-world", "phase": 5, "title": "Captain America: Brave New World", "type": "movie", "date": "2025-02-14", "story": 53, "summary": "Sam Wilson steps into a new role in a tense world of politics and power." },
    { "id": "daredevil-born-again-s1", "phase": 5, "title": "Daredevil: Born Again", "type": "series", "season": 1, "date": "2025-03-04", "story": 54, "summary": "Matt Murdock and Wilson Fisk clash again as New York's balance of power shifts.", "tmdb": { "q": "Daredevil: Born Again", "y": 2025 } },
    { "id": "thunderbolts", "phase": 5, "title": "Thunderbolts*", "type": "movie", "date": "2025-05-02", "story": 55, "summary": "A band of misfits and former operatives gets a mission nobody expects them to survive.", "tmdb": { "q": "Thunderbolts" } },
    { "id": "ironheart", "phase": 5, "title": "Ironheart", "type": "series", "date": "2025-06-24", "story": 56, "summary": "A brilliant young engineer returns to Chicago with big ideas and a dangerous new ally." },

    { "id": "the-fantastic-four-first-steps", "phase": 6, "title": "The Fantastic Four: First Steps", "type": "movie", "date": "2025-07-25", "story": 57, "summary": "A first family of explorers faces a cosmic threat in a retro-futuristic world.", "tmdb": { "q": "The Fantastic Four: First Steps" } },
    { "id": "eyes-of-wakanda", "phase": 6, "title": "Eyes of Wakanda", "type": "series", "date": "2025-08-01", "story": 0, "summary": "Animated tales of Wakanda's hidden warriors across the centuries." },
    { "id": "marvel-zombies", "phase": 6, "title": "Marvel Zombies", "type": "series", "date": "2025-09-24", "story": 58, "summary": "A grim animated tale of survivors in a world that has been overrun." },
    { "id": "wonder-man", "phase": 6, "title": "Wonder Man", "type": "series", "date": "2026-01-27", "story": 59, "summary": "A struggling actor chases the role of a lifetime in a superhero reboot." },
    { "id": "daredevil-born-again-s2", "phase": 6, "title": "Daredevil: Born Again", "type": "series", "season": 2, "date": "2026-03-24", "story": 60, "summary": "The fight for New York's streets escalates between Matt Murdock and Wilson Fisk.", "tmdb": { "q": "Daredevil: Born Again", "y": 2025 } },
    { "id": "the-punisher-one-last-kill", "phase": 6, "title": "The Punisher: One Last Kill", "type": "series", "format": "Special", "date": "2026-05-12", "story": 61, "summary": "Frank Castle searches for meaning beyond revenge in a standalone Disney+ special.", "check": "Confirmed on Disney's own site, but TMDB may file it as a movie or a TV episode.", "tmdb": { "kind": "movie" } },
    { "id": "spider-man-brand-new-day", "phase": 6, "title": "Spider-Man: Brand New Day", "type": "movie", "date": "2026-07-31", "story": 62, "summary": "Peter Parker returns for a fresh chapter with a street-level story.", "check": "Distributed by Sony Pictures. Disney+ availability differs.", "tmdb": { "y": 2026 } },
    { "id": "visionquest", "phase": 6, "title": "VisionQuest", "type": "series", "date": "2026-10-13", "story": 63, "summary": "Vision's story continues in a new series that picks up from WandaVision.", "check": "Premiere date comes from Wikipedia and trade press, not yet cross-checked on Marvel.com." },
    { "id": "avengers-doomsday", "phase": 6, "title": "Avengers: Doomsday", "type": "movie", "date": "2026-12-18", "story": 64, "summary": "The first of two Avengers films that close out the Multiverse Saga.", "check": "Date is widely reported, but release dates can still move." },
    { "id": "your-friendly-neighborhood-spider-man-s2", "phase": 6, "title": "Your Friendly Neighborhood Spider-Man", "type": "series", "season": 2, "date": "2027-01-13", "story": 65, "summary": "Peter Parker's animated adventures continue.", "check": "Date announced in October 2026; could change.", "tmdb": { "q": "Your Friendly Neighborhood Spider-Man", "y": 2025 } },
    { "id": "daredevil-born-again-s3", "phase": 6, "title": "Daredevil: Born Again", "type": "series", "season": 3, "date": "2027-03", "precision": "month", "story": 66, "summary": "Daredevil's story continues in a third season.", "check": "Month only. No exact date confirmed.", "tmdb": { "q": "Daredevil: Born Again", "y": 2025 } },
    { "id": "marvel-zombies-the-winter-soldier", "phase": 6, "title": "Marvel Zombies: The Winter Soldier", "type": "series", "format": "Special", "date": "2027-10", "precision": "month", "story": 67, "summary": "A continuation special for the animated horror series.", "check": "Month only. Wikipedia lists it as in production.", "tmdb": { "q": "Marvel Zombies", "y": 2025 } },
    { "id": "avengers-secret-wars", "phase": 6, "title": "Avengers: Secret Wars", "type": "movie", "date": "2027-12-17", "story": 68, "summary": "The planned finale of the Multiverse Saga, with the Russo brothers returning to direct.", "check": "Still in production; the date could move." }
  ]
};
