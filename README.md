# Scribd Printer Extension

A Chrome Extension that converts Scribd document URLs to embed URLs, automatically scrolls to load all pages, cleans up the DOM, and triggers the print dialog.

## Features

- **Auto-Conversion**: Detects Scribd document URLs and redirects to the embed view.
- **Auto-Scroll**: Automatically scrolls through the document to ensure all pages are loaded.
- **Clean Interface**: Removes toolbars, banners, and unnecessary elements for a clean print.
- **Smart Filename**: Sets the download filename to the actual document title.

## Installation

1. Open Chrome and navigate to `chrome://extensions/`.
2. Enable **Developer mode** in the top right.
3. Click **Load unpacked**.
4. Select this folder (`ScribdPrinterExtension`).

## Usage

1. Navigate to a Scribd document page.
2. Click the extension icon in the toolbar.
3. Click the **Convert & Print** button.
4. The extension will open the embed view, scroll through the document, and open the print dialog automatically.
