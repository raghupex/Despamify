# Despamify

**Despamify** is a powerful browser extension that automatically detects and filters AI-generated images on social media, news sites, and blogs. Reclaim your feed by choosing to blur, hide, or highlight synthetic images using a smart, context-aware keyword engine.

## ✨ Features

- **🧠 Smart Context Extraction**: Harvests text from surrounding elements, image attributes, figcaptions, and deep ancestor nodes to accurately determine if an image is AI-generated.
- **🎯 Tiered Keyword Engine**: Uses a confidence-scoring system based on high, medium, and low-tier keywords (e.g., "midjourney", "stable diffusion", "ai-generated") rather than simple flat lists, drastically reducing false positives.
- **🛡️ Multiple Filter Modes**:
  - **Blur (Default)**: Applies a clean blur and overlay to the image. Simply hover to reveal the original image.
  - **Hide**: Completely hides the image and its immediate container to keep your layout intact.
  - **Highlight**: Adds a bright outline and an "🤖 AI Content" badge to easily spot AI-generated imagery.
- **⚡ Dynamic Page Scanning**: Built with an optimized `MutationObserver`, it seamlessly processes dynamically loaded content on single-page applications and infinite-scroll feeds (like Reddit and X/Twitter).
- **🚀 High Performance**: Employs `WeakSet` deduplication to ensure images are processed efficiently and never twice.

## 🛠️ Installation

### Chrome / Chromium Browsers (Local Installation)

1. Clone or download this repository to your local machine.
2. Open your browser and navigate to the extensions page (`chrome://extensions/` or `edge://extensions/`).
3. Enable **Developer mode** in the top right corner.
4. Click on **Load unpacked** (or similar).
5. Select the `despamify` directory from the downloaded files.
6. The Despamify icon should now appear in your browser toolbar!

## ⚙️ How It Works

1. **Text Extractor**: Scans the DOM for every `<img>` tag and extracts contextual text (attributes, sibling text, captions).
2. **Keyword Engine**: Analyzes the extracted text. If it hits the score threshold based on AI-related keywords, it flags the image.
3. **Filter Engine**: Applies your chosen non-destructive filter (Blur, Hide, or Highlight) to the flagged image.
4. **Mutation Engine**: Watches for newly added nodes or lazy-loaded images to keep your feed clean in real-time.

## 💻 Tech Stack

- **Vanilla JavaScript**: Pure JS with no heavy dependencies for blazing-fast DOM manipulation.
- **CSS3**: Uses backdrop filters and modern layout techniques for overlays and badges.
- **Manifest V3**: Fully compliant with the latest Chrome extension standards.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to open an issue or submit a pull request if you want to contribute to the project.

## 📜 License

This project is licensed under the MIT License.
