document.addEventListener('DOMContentLoaded', async () => {
    const convertBtn = document.getElementById('convertBtn');
    const statusText = document.getElementById('status');

    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    if (tab && tab.url && tab.url.includes('scribd.com/document/')) {
        convertBtn.disabled = false;
        statusText.textContent = "Scribd document detected!";
    } else if (tab && tab.url && tab.url.includes('scribd.com/embeds/')) {
        statusText.textContent = "Already on embed page. Automation should run automatically.";
    } else {
        statusText.textContent = "Not a Scribd document.";
    }

    convertBtn.addEventListener('click', () => {
        if (tab && tab.url) {
            // Regex extract ID
            const match = tab.url.match(/scribd\.com\/document\/(\d+)/);
            if (match && match[1]) {
                const docId = match[1];
                let docTitle = tab.title || "Scribd Document";
                docTitle = docTitle.replace(/ - Scribd$/, "").replace(/ \| Scribd$/, "");
                const embedUrl = `https://www.scribd.com/embeds/${docId}/content?title=${encodeURIComponent(docTitle)}`;

                // Update tab to the embed URL
                chrome.tabs.update(tab.id, { url: embedUrl });
                window.close();
            } else {
                statusText.textContent = "Could not extract Document ID.";
            }
        }
    });
});
