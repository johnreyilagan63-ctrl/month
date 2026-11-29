# Our Little Universe — System Blueprint

## 1. Project Overview
**Project name:** Our Little Universe  
**Purpose:** A personalized, interactive anniversary website created as a digital gift for the user's girlfriend.  
**Homepage message:** Happy 6 Monthsary!  
**Recipient nickname:** My Love  
**Design direction:** Cute and dreamy, using pastel purple, lavender, soft pink, stars, hearts, and gentle animations.

The application is a small, static web system. It does not require a server, database, account registration, or backend. It can be deployed directly to Netlify, Vercel, or GitHub Pages.

## 2. Objectives
- Create a romantic and personalized online anniversary experience.
- Let the recipient open messages based on how she feels.
- Provide a fun relationship quiz.
- Reveal a surprise gift through an animated interaction.
- Display the time elapsed since the relationship start date.
- Provide a small heart-catching game.
- Allow the recipient to play or pause a chosen background song.
- Work on mobile phones, tablets, and desktop computers.

## 3. Intended User
### Recipient — My Love
- Opens the website using its shared deployment link.
- Reads personalized messages.
- Answers the relationship quiz.
- Opens the surprise gift.
- Views the relationship counter.
- Plays the mini-game.
- Plays or pauses the background music.

### Owner / Maintainer
The website owner edits the configuration and content directly in `script.js`:
- Relationship start date.
- Open When messages.
- Quiz questions and answers.
- Surprise gift message.
- Music file path.
- Optional photo or video paths.

There is no admin login because this is a private, single-recipient gift website.

## 4. Functional Requirements

### 4.1 Welcome / Home
- Display the title "Our Little Universe".
- Display "Happy 6 Monthsary!" and address the recipient as "My Love".
- Provide navigation to the system sections.
- Show floating heart and star decorations.

### 4.2 Open When...
- Show selectable envelope/message cards.
- Include message categories such as:
  - Open when you're sad.
  - Open when you miss me.
  - Open when you need a hug.
  - Open when you need a reminder that you're loved.
- Open a selected card in a readable modal.
- Allow the owner to edit all message text in `script.js`.

### 4.3 Relationship Quiz
- Present multiple-choice questions about the couple.
- Give immediate feedback after an answer.
- Track the score and show a final result.
- Allow the quiz to be restarted.
- Questions and answers are editable in `script.js`. Replace sample questions with real shared memories before deployment.

### 4.4 Surprise Gift
- Display an animated gift box.
- Reveal a personalized message when clicked.
- Optionally show a photo or video by changing the configured media path.

### 4.5 Love Counter
- Calculate the elapsed days, hours, minutes, and seconds from a configurable relationship start date.
- Update the display every second.
- The initial date is intentionally a placeholder. Set `relationshipStartDate` in `script.js` to the actual date before deployment.
- The counter uses the visitor's local browser time.

### 4.6 Catch My Hearts Mini-game
- Start and stop a short game session.
- Hearts fall through the game area.
- The player clicks/taps hearts to earn points.
- Display score and remaining time.
- Restart the game when the round ends.

### 4.7 Music Player
- Provide play/pause controls.
- Use a local audio file at `assets/our-song.mp3`.
- The owner must add a song file they have permission to use and name it `our-song.mp3`.
- Browsers generally block autoplay with sound. Music starts only after the recipient presses Play.

## 5. Non-Functional Requirements
- Responsive layout for mobile and desktop.
- Simple, readable, maintainable source code.
- No account credentials or personal information required.
- No external JavaScript libraries required.
- Basic accessibility: semantic buttons, labels, keyboard-operable controls, and readable contrast.
- Graceful behavior when optional music or media files are missing.

## 6. Technology Stack
| Layer | Technology |
|---|---|
| Structure | HTML5 |
| Presentation | CSS3 |
| Interactions | Vanilla JavaScript |
| Browser persistence | localStorage (optional quiz best score) |
| Deployment | Netlify, Vercel, or GitHub Pages |

## 7. Proposed File Structure
```text
our-little-universe/
├── index.html
├── styles.css
├── script.js
├── README.md
├── blueprint.md
└── assets/
    └── our-song.mp3   # add your own audio file
```

## 8. Data and Privacy
- The website is static and has no server-side database.
- Quiz answers and messages are processed in the visitor's browser.
- The best quiz score may be stored in localStorage on that device.
- Do not put private, sensitive, or identifying information in a public website.
- Anyone with the deployed URL may be able to view the website. Use an unlisted/private hosting option if confidentiality is important; a static site does not provide real access control.

## 9. Deployment Plan
1. Extract the project ZIP.
2. Open `script.js`.
3. Set `relationshipStartDate` to the real date you became a couple.
4. Replace the sample quiz questions and answers with real shared memories.
5. Personalize the Open When messages and surprise message.
6. Add your chosen audio file as `assets/our-song.mp3`.
7. Test the site locally by opening `index.html` in a browser.
8. Upload the entire project folder to Netlify Drop, or connect the folder's Git repository to Netlify/Vercel.
9. Open the deployed URL on a phone and test all buttons, the counter, and music.

## 10. Acceptance Criteria
- Home page displays the correct anniversary greeting and nickname.
- Each Open When card reveals its matching message.
- Quiz accepts answers, calculates a score, and can restart.
- Gift interaction reveals the surprise.
- Counter updates every second after the date is configured.
- Hearts can be caught and scored in the mini-game.
- Music can be played and paused after a user interaction.
- Layout works on narrow mobile screens and desktop screens.

## 11. Future Enhancements
- Add a private photo gallery.
- Add a timeline of important dates.
- Add a password screen (note: client-side passwords are not strong security).
- Add a custom video message.
- Add a QR code linking to the deployed website.
