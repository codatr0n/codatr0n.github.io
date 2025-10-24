# Personal Profile Website - Terminal Theme

A nerdy business card website with a macOS iTerm2-style terminal interface built with vanilla HTML, CSS, and JavaScript.

## Project Overview

This is a personal portfolio website designed as an interactive terminal experience. It features:
- ASCII art banner with pink-to-purple gradient
- Animated terminal commands that display profile information
- JSON-based content for easy maintenance
- Fully responsive design
- Mobile-friendly with tap-to-continue support

## Tech Stack

- **HTML5** - Semantic structure
- **CSS3** - Snazzy terminal theme with gradients
- **Vanilla JavaScript** - No frameworks, pure ES6+
- **JSON** - Data storage for profile information

## Project Structure

```
personal-profile-website/
├── index.html              # Main HTML structure with terminal window
├── styles.css              # Snazzy theme styling and animations
├── script.js               # Terminal animation engine
└── data/
    ├── profile.json        # Personal details and skills
    ├── work.json           # Work experience history
    ├── interests.json      # Hobbies and interests
    └── contact.json        # Contact information and social links
```

## Features

### Terminal Window
- macOS-style window chrome with traffic light buttons (red, yellow, green)
- Title: "Erik MK - Personal Website"
- Fixed height (600px desktop, calc(100vh - 50px) mobile)
- Snazzy color theme

### ASCII Art Banner
- Displays "ERIK MK" immediately on page load
- Pink-to-purple gradient ( #ff6ac1 → #9d4edd )
- Left-aligned with subtle glow effect

### Animation Sequence
1. Page loads → Banner displays instantly
2. 5-second delay for user to observe
3. Typing animation starts: `cat profile.json`
4. JSON content fades in with syntax highlighting
5. "[Press Enter or tap to continue...]" prompt
6. Repeat for: `cat work.json`, `cat interests.json`, `cat contact.json`
7. After final command: Interactive mode enabled

### Terminal Features
- **Typing Animation**: 40-160ms random delays for realistic effect
- **Syntax Highlighting**: JSON keys, strings, numbers, booleans, null values
- **Interactive Commands**:
  - `cat [filename]` - Display JSON file contents
  - `help` - Show available commands
  - `clear` - Clear terminal output
- **Colored Prompt**: Starship-style `root@localhost:~$` with color-coded segments
- **Blinking Cursor**: Block-style cursor that blinks at 1s intervals
- **Auto-scroll**: Smooth scrolling as content appears

### Mobile Support
- Touch/tap anywhere to continue animation
- Full-width terminal on mobile devices
- Responsive font sizes
- Works on all screen sizes

## Color Scheme (Snazzy Theme)

```css
--snazzy-bg: #282a36           /* Dark background */
--snazzy-fg: #eff0eb           /* Foreground text */
--snazzy-red: #ff5c57          /* Error messages */
--snazzy-green: #5af78e        /* JSON strings */
--snazzy-yellow: #f3f99d       /* JSON numbers */
--snazzy-blue: #57c7ff         /* JSON booleans */
--snazzy-magenta: #ff6ac1      /* JSON keys */
--snazzy-cyan: #9aedfe         /* Username in prompt */
--snazzy-bright-black: #686868 /* Hints */
```

## JSON Data Structure

### profile.json
- Name, title, location
- Bio (with emojis)
- Years of experience
- Skills array
- Availability status
- Timezone

### work.json
- Array of experience objects
- Each with: company, role, duration, description, technologies, highlights
- Chronologically ordered (most recent first)
- Includes emojis for visual appeal

### interests.json
- Categorized into 4 groups:
  - 💡 Technology & Innovation
  - 🔧 Homelab & Tech Tinkering
  - 🎵 Music & Audio
  - 🎮 Gaming & Leisure
- Each category contains items with name and description

### contact.json
- Email address
- Preferred contact method
- Social platforms (LinkedIn, GitHub)
- Availability status and response time

## Development Notes

### Animation Timing
- Initial delay: 5000ms (5 seconds)
- Typing delay: 40-160ms random (realistic variation)
- JSON fade-in: 20ms steps, 5% opacity increments
- Pause between commands: 300ms

### Key CSS Classes
- `.ascii-banner` - Gradient banner styling
- `.terminal-window` - Main terminal container
- `.window-controls` - macOS traffic lights
- `.terminal-content` - Scrollable content area (600px fixed)
- `.prompt-user/host/path/symbol` - Colored prompt segments
- `.json-key/string/number/boolean/null` - Syntax highlighting
- `.cursor` - Block cursor with blink animation
- `.hint` - Helper text for user
- `.terminal-waiting` - Pointer cursor during wait state

### JavaScript Architecture
- `Terminal` class manages all functionality
- Event-driven architecture (keyboard + touch)
- Async/await for animation sequencing
- Modular methods for each feature
- State management: `isAnimating`, `waitingForEnter`, `queueIndex`

## Running the Website

### Local Development
```bash
# Start a local server (required for fetch to work)
python3 -m http.server 8000

# Or use any other local server
# Then visit: http://localhost:8000
```

### Deployment
Simply upload all files to any static hosting service:
- GitHub Pages
- Netlify
- Vercel
- AWS S3
- Your own server

## Customization

### Update Personal Information
Edit the JSON files in `/data/` directory:
1. `profile.json` - Your details
2. `work.json` - Your work history
3. `interests.json` - Your hobbies
4. `contact.json` - Your contact info

### Change Colors
Edit CSS variables in `styles.css`:
```css
:root {
  --snazzy-bg: #282a36;
  /* etc... */
}
```

### Modify Animation Speed
Edit `getTypingDelay()` in `script.js`:
```javascript
getTypingDelay() {
  return 40 + Math.random() * 120; // Adjust these values
}
```

### Change ASCII Art
Edit `displayBannerSync()` method in `script.js` to replace the ASCII art string.

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- CSS Grid & Flexbox support required
- ES6+ JavaScript features
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- No external dependencies
- Minimal JavaScript (~370 lines)
- CSS-based animations (GPU accelerated)
- Lazy JSON loading (fetch on demand)
- Total page size: < 50KB

## Accessibility Notes

- Semantic HTML structure
- Keyboard navigation support
- Touch-friendly on mobile
- High contrast color scheme
- Readable font sizes

## Future Enhancements (Ideas)

- Add more interactive commands
- Implement command history (up/down arrows)
- Add tab completion
- Theme switcher
- Easter eggs in commands
- Export resume as PDF command
- Dark/light mode toggle

## Credits

- **Theme**: Snazzy terminal color scheme
- **Font**: Menlo, Monaco, Courier New (monospace stack)
- **ASCII Art**: Option 16 (Delta Corps Priest style)
- **Built with**: Claude Code AI assistant

## License

Personal project - customize as needed for your own use.

---

**Last Updated**: October 2025
