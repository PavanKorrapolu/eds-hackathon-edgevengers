export default function decorate(block) {
  // Get the block content
  const rows = [...block.children];

  // Clear the block content
  block.innerHTML = '';

  if (rows.length === 0) {
    return;
  }

  // Expected structure:
  // Row 1: Eyebrow text (category)
  // Row 2: Main title
  // Row 3: Subtitle/description
  // Row 4: Author name
  // Row 5: Author title
  // Row 6: Author company
  // Row 7: Author image
  // Row 8: Hero image

  let eyebrow = '';
  let title = '';
  let subtitle = '';
  let authorName = '';
  let authorTitle = '';
  let authorCompany = '';
  let authorImage = '';
  let heroImage = '';

  // Extract content from rows
  if (rows[0]) {
    eyebrow = rows[0].textContent.trim();
  }

  if (rows[1]) {
    title = rows[1].textContent.trim();
  }

  if (rows[2]) {
    subtitle = rows[2].textContent.trim();
  }

  if (rows[3]) {
    authorName = rows[3].textContent.trim();
  }

  if (rows[4]) {
    authorTitle = rows[4].textContent.trim();
  }

  if (rows[5]) {
    authorCompany = rows[5].textContent.trim();
  }

  if (rows[6]) {
    const img = rows[6].querySelector('img');
    if (img) {
      authorImage = img.src;
    }
  }

  if (rows[7]) {
    const img = rows[7].querySelector('img');
    if (img) {
      heroImage = img.src;
    }
  }

  // Create container
  const container = document.createElement('div');
  container.className = 'article-hero-container';

  // Create content section
  const content = document.createElement('div');
  content.className = 'article-hero-content';

  // Add eyebrow
  if (eyebrow) {
    const eyebrowElement = document.createElement('div');
    eyebrowElement.className = 'article-hero-eyebrow';
    eyebrowElement.textContent = eyebrow;
    content.appendChild(eyebrowElement);
  }

  // Add title
  if (title) {
    const titleElement = document.createElement('h1');
    titleElement.className = 'article-hero-title';
    titleElement.textContent = title;
    content.appendChild(titleElement);
  }

  // Add subtitle
  if (subtitle) {
    const subtitleElement = document.createElement('p');
    subtitleElement.className = 'article-hero-subtitle';
    subtitleElement.textContent = subtitle;
    content.appendChild(subtitleElement);
  }

  // Add author section
  if (authorName || authorTitle || authorCompany || authorImage) {
    const authorSection = document.createElement('div');
    authorSection.className = 'article-hero-author';

    // Author image
    if (authorImage) {
      const authorImg = document.createElement('img');
      authorImg.className = 'article-hero-author-image';
      authorImg.src = authorImage;
      authorImg.alt = authorName || 'Author';
      authorSection.appendChild(authorImg);
    }

    // Author info
    const authorInfo = document.createElement('div');
    authorInfo.className = 'article-hero-author-info';

    if (authorName) {
      const nameElement = document.createElement('div');
      nameElement.className = 'article-hero-author-name';
      nameElement.textContent = authorName;
      authorInfo.appendChild(nameElement);
    }

    if (authorTitle) {
      const titleElement = document.createElement('div');
      titleElement.className = 'article-hero-author-title';
      titleElement.textContent = authorTitle;
      authorInfo.appendChild(titleElement);
    }

    if (authorCompany) {
      const companyElement = document.createElement('div');
      companyElement.className = 'article-hero-author-company';
      companyElement.textContent = authorCompany;
      authorInfo.appendChild(companyElement);
    }

    authorSection.appendChild(authorInfo);
    content.appendChild(authorSection);
  }

  // Create image section
  const imageContainer = document.createElement('div');
  imageContainer.className = 'article-hero-image-container';

  if (heroImage) {
    const heroImg = document.createElement('img');
    heroImg.className = 'article-hero-image';
    heroImg.src = heroImage;
    heroImg.alt = title || 'Article hero image';
    imageContainer.appendChild(heroImg);
  }

  // Append sections to container
  container.appendChild(content);
  container.appendChild(imageContainer);

  // Append container to block
  block.appendChild(container);
}
