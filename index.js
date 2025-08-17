
  const buttons = document.querySelectorAll('.nav-btn');

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const targetClass = button.getAttribute('data-target');

      // Hide all sections
      document.querySelectorAll('.about-section, .services-section').forEach(section => {
        section.classList.add('hidden');
      });

      // Show the target section
      const targetSection = document.querySelector(`.${targetClass}`);
      if (targetSection) {
        targetSection.classList.remove('hidden');
      } else {
        console.error("Section not found:", targetClass);
      }
    });
  });
