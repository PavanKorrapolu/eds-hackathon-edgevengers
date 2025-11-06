export default function decorate(block) {
  // Get the block content
  const rows = [...block.children];
  // Clear the block content
  block.innerHTML = '';
  if (rows.length === 0) {
    return;
  }
  // Expected structure:
  // Row 1: Date
  // Row 2: Read time
  // Row 3: Share links (optional)
  // Row 4+: Article content (rich text)
  let date = '';
  let readTime = '';
  let shareLinks = [];
  let content = '';
  // Extract metadata
  if (rows[0]) {
    date = rows[0].textContent.trim();
  }
  if (rows[1]) {
    readTime = rows[1].textContent.trim();
  }
  // Check if row 2 contains share links
  if (rows[2]) {
    const links = rows[2].querySelectorAll('a');
    if (links.length > 0) {
      shareLinks = Array.from(links).map((link) => ({
        url: link.href,
        text: link.textContent.trim(),
      }));
    } else {
      // If no links, treat as content
      content = rows.slice(2).map((row) => row.innerHTML).join('');
    }
  }
  // Get content starting from appropriate row
  if (shareLinks.length > 0) {
    content = rows.slice(3).map((row) => row.innerHTML).join('');
  } else if (!content) {
    content = rows.slice(2).map((row) => row.innerHTML).join('');
  }
  // Create meta section
  if (date || readTime || shareLinks.length > 0) {
    const metaSection = document.createElement('div');
    metaSection.className = 'article-meta';
    // Date and read time
    if (date || readTime) {
      const dateInfo = document.createElement('div');
      dateInfo.className = 'article-date-info';
      if (date) {
        const dateElement = document.createElement('span');
        dateElement.className = 'article-date';
        dateElement.textContent = date;
        dateInfo.appendChild(dateElement);
      }
      if (readTime) {
        const readTimeElement = document.createElement('span');
        readTimeElement.className = 'article-read-time';
        readTimeElement.textContent = readTime;
        dateInfo.appendChild(readTimeElement);
      }
      metaSection.appendChild(dateInfo);
    }
    // Share section
    if (shareLinks.length > 0) {
      const shareSection = document.createElement('div');
      shareSection.className = 'article-share';
      shareLinks.forEach(({ url, text }) => {
        const shareLink = document.createElement('a');
        shareLink.className = 'share-icon';
        shareLink.href = url;
        shareLink.title = `Share on ${text}`;
        shareLink.target = '_blank';
        shareLink.rel = 'noopener noreferrer';
        // Add simple text or icon based on the platform
        if (text.toLowerCase().includes('twitter') || text.toLowerCase().includes('x')) {
          shareLink.innerHTML = '𝕏';
        } else if (text.toLowerCase().includes('linkedin')) {
          shareLink.innerHTML = 'in';
        } else if (text.toLowerCase().includes('facebook')) {
          shareLink.innerHTML = 'f';
        } else if (text.toLowerCase().includes('copy') || text.toLowerCase().includes('link')) {
          shareLink.innerHTML = '🔗';
        } else {
          shareLink.textContent = text.charAt(0).toUpperCase();
        }
        shareSection.appendChild(shareLink);
      });
      metaSection.appendChild(shareSection);
    }
    block.appendChild(metaSection);
  }
  // Create content section
  if (content) {
    const contentSection = document.createElement('div');
    contentSection.className = 'article-body';
    contentSection.innerHTML = content;
    // Process headings to add IDs for navigation
    const headings = contentSection.querySelectorAll('h1, h2, h3, h4, h5, h6');
    headings.forEach((heading) => {
      const text = heading.textContent.trim();
      const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      heading.id = id;
    });
    block.appendChild(contentSection);
  }
  // Add copy link functionality for share icons
  const copyLinks = block.querySelectorAll('.share-icon[title*="copy"], .share-icon[title*="link"]');
  copyLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      navigator.clipboard.writeText(window.location.href);
      // Show feedback
      const originalText = link.innerHTML;
      link.innerHTML = '✓';
      setTimeout(() => {
        link.innerHTML = originalText;
      }, 1000);
    });
  });
}
