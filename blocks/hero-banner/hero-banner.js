export default function decorate(block) {
  // Get the block content
  const rows = [...block.children];

  // Clear the block content
  block.innerHTML = '';

  if (rows.length === 0) {
    return;
  }

  // Expected structure:
  // Row 1: Background image
  // Row 2: Title
  // Row 3: Rich text content
  // Row 4: Button (text and link)

  let backgroundImage = '';
  let title = '';
  let richText = '';
  let buttonText = '';
  let buttonLink = '';

  // Extract background image from first row
  if (rows[0]) {
    const img = rows[0].querySelector('img');
    if (img) {
      backgroundImage = img.src;
    }
  }

  // Extract title from second row
  if (rows[1]) {
    title = rows[1].textContent.trim();
  }

  // Extract rich text from third row
  if (rows[2]) {
    richText = rows[2].innerHTML;
  }

  // Extract button information from fourth row
  if (rows[3]) {
    const buttonCell = rows[3].children[0];
    if (buttonCell) {
      // Check if there's a link
      const link = buttonCell.querySelector('a');
      if (link) {
        buttonText = link.textContent.trim();
        buttonLink = link.href;
      } else {
        // If no link, treat as plain text for button
        buttonText = buttonCell.textContent.trim();
        buttonLink = '#';
      }
    }
  }

  // Set background image
  if (backgroundImage) {
    block.style.backgroundImage = `url(${backgroundImage})`;
  }

  // Create content structure
  const content = document.createElement('div');
  content.className = 'hero-banner-content';

  // Add title
  if (title) {
    const titleElement = document.createElement('h1');
    titleElement.className = 'hero-banner-title';
    titleElement.textContent = title;
    content.appendChild(titleElement);
  }

  // Add rich text
  if (richText) {
    const textElement = document.createElement('div');
    textElement.className = 'hero-banner-text';
    textElement.innerHTML = richText;
    content.appendChild(textElement);
  }

  // Add button
  if (buttonText) {
    const buttonElement = document.createElement('a');
    buttonElement.className = 'hero-banner-button';
    buttonElement.href = buttonLink;
    buttonElement.textContent = buttonText;

    // If it's an internal link, add appropriate handling
    if (buttonLink.startsWith('/') || buttonLink.includes(window.location.hostname)) {
      buttonElement.setAttribute('data-internal-link', 'true');
    }

    content.appendChild(buttonElement);
  }

  // Append content to block
  block.appendChild(content);
}
