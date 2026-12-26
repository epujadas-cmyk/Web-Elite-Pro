    (function() {
      const cards = document.querySelectorAll('#soluciones .group');
      cards.forEach(card => {
        card.addEventListener('pointerenter', () => {
          card.style.transform = 'translateY(-2px)';
          card.style.transition = 'transform 0.3s ease';
        });
        card.addEventListener('pointerleave', () => {
          card.style.transform = 'translateY(0px)';
        });
      });
    })();
