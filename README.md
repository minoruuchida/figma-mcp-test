# Placeholder Text Generator

A beautiful Fluent UI React application for generating Lorem ipsum placeholder text. Built with Microsoft Fluent UI components and optimized for both web and Microsoft Teams.

## Features

- ✨ **Modern Fluent UI Design** - Uses Microsoft's Fluent Design System
- 📝 **Flexible Text Generation** - Generate by paragraphs or characters
- 🎯 **Smart Input Validation** - Numbers-only input with range validation
- ⌨️ **Keyboard Shortcuts** - Press Enter to generate text
- 📋 **Auto-copy to Clipboard** - Generated text is automatically copied
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile
- 🎨 **Professional UI** - Clean, modern interface with proper spacing

## Live Demo

Visit the live application: [https://minoruuchida.github.io/figma-mcp-test](https://minoruuchida.github.io/figma-mcp-test)

## Usage

1. **Select generation mode**: Choose between Paragraphs (1-20) or Characters (1-10000)
2. **Enter amount**: Type the number of paragraphs/characters you want
3. **Generate**: Click the button or press Enter
4. **Copy**: Text is auto-copied to clipboard, or use the copy button

## Features in Detail

### Text Generation Modes
- **Paragraphs**: Generates realistic Lorem ipsum paragraphs with varying sentence counts
- **Characters**: Generates exact character count, always ending with a period (except for single character)

### User Experience
- **Enter key support**: Press Enter anywhere to generate text
- **Input validation**: Only accepts numbers within valid ranges
- **Auto-focus**: Input field maintains focus for quick iterations
- **Toast notifications**: Visual feedback when text is copied

## Development

### Prerequisites
- Node.js 18+
- npm

### Setup
```bash
# Clone the repository
git clone https://github.com/minoruuchida/figma-mcp-test.git
cd figma-mcp-test

# Install dependencies
npm install

# Start development server
npm start
```

### Build for Production
```bash
# Create production build
npm run build

# Deploy to GitHub Pages
npm run deploy
```

## Technology Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Fluent UI v9** - Microsoft's design system
- **GitHub Pages** - Free hosting with HTTPS

## Project Structure

```
figma-mcp-test/
├── public/           # Static files
├── src/
│   ├── App.tsx      # Main application component
│   └── index.tsx    # Application entry point
├── memory/          # Spec-driven development files
├── specs/           # Feature specifications
├── diary/           # Development session logs
└── prompts/         # AI interaction templates
```

## Microsoft Teams Integration

This app is designed to work seamlessly in Microsoft Teams:
- HTTPS hosting via GitHub Pages
- Responsive design for Teams interface
- Professional Fluent UI components
- Clipboard integration for easy sharing

## License

MIT License - feel free to use this project for your own needs!

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

Built with ❤️ using Microsoft Fluent UI and React
