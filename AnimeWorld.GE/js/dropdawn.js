// Dropdown toggle for ფილმები
    const filmeButton = document.getElementById('filme-button');
    const filmeDropdown = document.getElementById('filme-dropdown');

    filmeButton.addEventListener('click', (e) => {
      e.preventDefault();
      const expanded = filmeButton.getAttribute('aria-expanded') === 'true';
      filmeButton.setAttribute('aria-expanded', !expanded);
      if (!expanded) {
        filmeDropdown.classList.add('show');
      } else {
        filmeDropdown.classList.remove('show');
      }
    });

    // Dropdown toggle for სერიალები
    const serialebiButton = document.getElementById('serialebi-button');
    const serialebiDropdown = document.getElementById('serialebi-dropdown');

    serialebiButton.addEventListener('click', (e) => {
      e.preventDefault();
      const expanded = serialebiButton.getAttribute('aria-expanded') === 'true';
      serialebiButton.setAttribute('aria-expanded', !expanded);
      if (!expanded) {
        serialebiDropdown.classList.add('show');
      } else {
        serialebiDropdown.classList.remove('show');
      }
    });

    // Close dropdowns if clicked outside
    document.addEventListener('click', (e) => {
      if (
        !filmeButton.contains(e.target) &&
        !filmeDropdown.contains(e.target)
      ) {
        filmeDropdown.classList.remove('show');
        filmeButton.setAttribute('aria-expanded', 'false');
      }
      if (
        !serialebiButton.contains(e.target) &&
        !serialebiDropdown.contains(e.target)
      ) {
        serialebiDropdown.classList.remove('show');
        serialebiButton.setAttribute('aria-expanded', 'false');
      }
    });