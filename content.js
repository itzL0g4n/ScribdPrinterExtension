console.log("Scribd Printer Extension: Content script loaded.");

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function runAutomation() {
    console.log("Scribd Printer Extension: Starting automation...");

    // Set document title if provided in URL
    const urlParams = new URLSearchParams(window.location.search);
    const titleParam = urlParams.get('title');
    if (titleParam) {
        document.title = titleParam;
        console.log(`Scribd Printer Extension: Title set to "${titleParam}"`);
    }

    // Wait for initial load
    await sleep(2000);

    /* STEP 01: SCROLL */
    // Wait for pages to definitely be there
    console.log("Scribd Printer Extension: Waiting for pages...");
    let pageElements = document.querySelectorAll("[class*='page']");
    let attempts = 0;
    while (pageElements.length === 0 && attempts < 10) {
        await sleep(1000);
        pageElements = document.querySelectorAll("[class*='page']");
        attempts++;
        console.log(`Waiting for pages... attempt ${attempts}`);
    }

    if (pageElements.length === 0) {
        console.warn("Scribd Printer Extension: No pages found after waiting. Scrolling might fail.");
    } else {
        console.log(`Scribd Printer Extension: Found ${pageElements.length} pages. Starting scroll...`);
    }

    for (let i = 0; i < pageElements.length; i++) {
        const page = pageElements[i];
        page.scrollIntoView();
        // Visual feedback
        page.style.border = "2px solid red";
        await sleep(500); // 0.5s wait
        page.style.border = "none";
    }
    console.log("Scribd Printer Extension: Finished scrolling.");

    await sleep(2000);

    /* STEP 02: DELETE DIVS - CLASS */
    console.log("Scribd Printer Extension: Cleaning DOM...");

    // Remove toolbars
    const toolbarTop = document.querySelector('.toolbar_top');
    if (toolbarTop) {
        toolbarTop.remove();
        console.log("Removed .toolbar_top");
    }

    const toolbarBottom = document.querySelector('.toolbar_bottom');
    if (toolbarBottom) {
        toolbarBottom.remove();
        console.log("Removed .toolbar_bottom");
    }

    // Remove promo banners if any (often popups appear)
    const promos = document.querySelectorAll('.promo_banner, .app_promo');
    promos.forEach(el => el.remove());

    // Deleting container styles
    const scrollers = document.querySelectorAll('.document_scroller');
    scrollers.forEach(el => {
        el.setAttribute('class', '');
        // Also ensure overflow is visible for printing
        el.style.overflow = "visible";
        el.style.height = "auto";
    });

    // Ensure body allows scrolling/printing
    document.body.style.overflow = "visible";
    document.body.style.height = "auto";

    console.log("Scribd Printer Extension: DOM cleaned.");

    /* STEP 03: PRINT PDF */
    console.log("Scribd Printer Extension: Triggering print...");
    // Give a moment for layout to settle
    await sleep(1000);
    window.print();
}

// Check if we should run. 
// Since this script matches the embed URL directly in manifest, it runs on load.
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', runAutomation);
} else {
    runAutomation();
}
