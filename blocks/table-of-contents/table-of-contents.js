function addScrollSpy() {
  // Wait for DOM to be ready
  setTimeout(() => {
    const links = document.querySelectorAll('.toc-link');
    const sections = [];

    // Find corresponding sections in the page
    links.forEach((link) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        const targetId = href.substring(1);
        const target = document.getElementById(targetId)
                      || document.querySelector('h1, h2, h3, h4, h5, h6');
        if (target) {
          sections.push({ link, target });
        }
      }
    });

    // Add scroll listener
    function updateActiveLink() {
      const scrollPosition = window.scrollY + 100;

      let activeSection = null;
      sections.forEach(({ target }) => {
        if (target.offsetTop <= scrollPosition) {
          activeSection = target;
        }
      });

      // Update active states
      links.forEach((link) => link.classList.remove('active'));

      if (activeSection) {
        const activeLink = sections.find(({ target }) => target === activeSection)?.link;
        if (activeLink) {
          activeLink.classList.add('active');
        }
      }
    }

    // Add click handlers for smooth scrolling
    links.forEach((link) => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href && href.startsWith('#')) {
          e.preventDefault();
          const target = document.querySelector(href);
          if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
          }
        }
      });
    });

    window.addEventListener('scroll', updateActiveLink);
    updateActiveLink();
  }, 100);
}

export default function decorate(block) {
  // Get the block content
  const rows = [...block.children];

  // Clear the block content
  block.innerHTML = '';

  if (rows.length === 0) {
    return;
  }

  // First row should contain the header text (e.g., "In this article")
  let headerText = 'In this article';
  if (rows[0]) {
    headerText = rows[0].textContent.trim();
  }

  // Create header
  const header = document.createElement('div');
  header.className = 'toc-header';
  header.textContent = headerText;
  block.appendChild(header);

  // Create list
  const list = document.createElement('ul');
  list.className = 'toc-list';

  // Process remaining rows as navigation items
  for (let i = 1; i < rows.length; i += 1) {
    const row = rows[i];
    const cellContent = row.children[0];

    if (cellContent) {
      const listItem = document.createElement('li');
      listItem.className = 'toc-item';

      // Check if there's a link in the cell
      const existingLink = cellContent.querySelector('a');

      if (existingLink) {
        // Use existing link
        const link = document.createElement('a');
        link.className = 'toc-link';
        link.href = existingLink.href;
        link.textContent = existingLink.textContent;
        listItem.appendChild(link);
      } else {
        // Create anchor link from text
        const text = cellContent.textContent.trim();
        const link = document.createElement('a');
        link.className = 'toc-link';
        link.href = `#${text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
        link.textContent = text;
        listItem.appendChild(link);
      }

      list.appendChild(listItem);
    }
  }

  block.appendChild(list);

  // Add scroll spy functionality
  addScrollSpy();
}
