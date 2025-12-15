# Coming Soon Landing Page

A stunning, modern, and interactive coming soon page built with pure HTML, CSS, and JavaScript. Features a captivating animated canvas background with particle effects, mouse-reactive interactions, and a sleek centered card design.

## ✨ Features

- **Interactive Canvas Background** - Dynamic animated particles with mouse-tracking physics
- **Animated Gradient Orbs** - Floating ethereal glows that shift across the screen
- **Particle Network** - Connected particles creating an elegant web effect
- **Mouse Trail Effect** - Smooth trail following your cursor movements
- **Responsive Design** - Fully mobile-friendly with adaptive layout
- **Modern Typography** - Clean, bold fonts (Space Grotesk & Manrope)
- **Glassmorphism UI** - Frosted glass effect on the card with backdrop blur
- **Zero Dependencies** - Pure vanilla JavaScript, no frameworks required
- **Smooth Animations** - Performance-optimized fade-ins and transitions
- **Dark Theme** - Modern dark background with vibrant accent colors

## 📁 Project Structure

```
.
├── index.html      # Main HTML structure
├── style.css       # Styling and layout
├── app.js          # Interactive background and animations
└── readme.md       # This file
```

## 🎨 Color Scheme

- **Primary Background**: `#05060d` (Almost black)
- **Text Color**: `#eaf2ff` (Light blue-white)
- **Accent 1**: `#6cf3c5` (Mint green)
- **Accent 2**: `#7aa8ff` (Periwinkle blue)
- **Palette Colors**: Purple (`#5227FF`), Pink (`#FF9FFC`), Lavender (`#B19EEF`)

## 🚀 Quick Start

1. **Clone or Download** this project to your desired location
2. **Open `index.html`** in any modern web browser
3. **That's it!** No build process, no npm install—just open and enjoy

## 💻 Browser Support

- ✅ Chrome/Chromium (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (Latest)
- ✅ Edge (Latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🎮 Interactions

- **Mouse Movement**: Particles follow and attract to your cursor
- **Hovering**: Glowing aura pulses around the cursor
- **Auto-Demo**: When idle, particles animate automatically
- **Touch Support**: Works seamlessly on touch devices

## 🔧 Customization

### Change the Headline and Copy

Edit `index.html`:
```html
<h1>Your Custom Headline Here</h1>
<p>Your custom description text here.</p>
```

### Modify Colors

Edit `style.css` in the `:root` section:
```css
:root {
  --bg: #05060d;           /* Background color */
  --fg: #eaf2ff;           /* Foreground/text color */
  --accent: #6cf3c5;       /* Primary accent */
  --accent-2: #7aa8ff;     /* Secondary accent */
}
```

### Adjust Particle Animation

Edit `app.js` variables:
```javascript
const particleCount = 80;          // Number of particles (1-200)
const colors = [                   // Particle color palette
  "#5227FF", "#FF9FFC", "#B19EEF", "#6cf3c5", "#7aa8ff"
];
```

### Fine-tune Background Effects

```javascript
const maxTrail = 20;               // Mouse trail length
const mouse force values           // Particle attraction strength
const drawOrbs() speed/intensity   // Floating orb animation speed
```

## 📱 Responsive Breakpoints

The page adapts gracefully to all screen sizes:
- **Mobile (< 640px)**: Reduced padding, smaller fonts
- **Tablet**: Full layout with adjusted spacing
- **Desktop**: Optimal spacing and typography

## 🎬 Animation Details

### Particles
- 80 particles by default
- Attracted to mouse position
- Fade in/out smoothly
- Connected with lines when close
- Auto-reset when off-screen

### Orbs
- Two floating radial gradients
- Smooth sine-wave motion
- Purple and pink color scheme
- Vary in size and opacity

### Background Gradient
- Multi-layered radial gradients
- Dark base with colored accents
- Subtle purple and pink glows

### Mouse Glow
- Reactive glow around cursor
- Pulsing size animation
- Teal/cyan color
- High transparency for blend effect

## ⚡ Performance

- Optimized canvas rendering
- Efficient particle physics
- Minimal repaints
- Smooth 60 FPS on modern devices
- Lightweight—under 20KB total

## 📝 Files Overview

### `index.html`
- Semantic HTML structure
- Links to external CSS and JS
- Canvas element for background
- Coming Soon card with tagline
- Feature pills

### `style.css`
- CSS custom properties (variables)
- Flexbox centering
- Animations (@keyframes)
- Responsive design
- Glassmorphism styling

### `app.js`
- Canvas 2D rendering
- Particle physics engine
- Mouse tracking and interaction
- Auto-demo animation loop
- Resize handling

## 🛠️ How It Works

1. **Canvas Setup**: Creates a full-screen canvas matching window dimensions
2. **Particle System**: 80 particles spawn randomly and follow physics rules
3. **Mouse Interaction**: Particles are attracted to cursor position
4. **Drawing Pipeline**:
   - Background gradients
   - Floating orbs with radial gradients
   - Mouse glow effect
   - Particle connections
   - Individual particles
5. **Animation Loop**: Continuous requestAnimationFrame updates at 60 FPS

## 🎯 Use Cases

- SaaS product launch pages
- Event countdown pages
- Beta signup pages
- Portfolio "under construction" pages
- Product preview pages
- Maintenance pages

## 📄 License

Free to use and modify for personal and commercial projects.

## 🤝 Contributing

Feel free to fork, modify, and improve! Some ideas:
- Add email signup integration
- Add countdown timer
- Add sound effects
- Add more particle types
- Add theme switcher (light/dark)

## 📞 Support

For issues or questions:
1. Check browser console for errors (F12)
2. Ensure JavaScript is enabled
3. Try a different browser
4. Check file paths are correct

## 🎉 Enjoy!

This is your modern, beautiful coming soon page. Customize it to match your brand and launch it with confidence!