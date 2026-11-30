// Presentation Interactive Scripts
document.addEventListener('DOMContentLoaded', () => {
  // Initialize Reveal.js
  if (typeof Reveal !== 'undefined') {
    Reveal.initialize({
      width: 1200,
      height: 700,
      margin: 0.08,
      minScale: 0.2,
      maxScale: 2.0,
      hash: true,
      slideNumber: 'c/t',
      controls: true,
      progress: true,
      history: true,
      center: false,
      transition: 'fade', // sleek subtle transition
      backgroundTransition: 'fade',
      keyboard: {
        // custom key triggers if needed
        191: () => toggleShortcutsModal() // '/' or '?' key
      }
    });
  }

  // Set up interactive components
  initInteractiveSheet();
  initFormulaPlayground();
  initQuiz();
  initModalAndControls();
});

/* 1. Interactive Spreadsheet Grid Logic */
function initInteractiveSheet() {
  const table = document.getElementById('demo-sheet-table');
  const nameBox = document.getElementById('sheet-name-box');
  const formulaBar = document.getElementById('sheet-formula-input');
  const infoType = document.getElementById('sheet-cell-info-type');
  const infoDesc = document.getElementById('sheet-cell-info-desc');

  if (!table || !nameBox || !formulaBar) return;

  const cells = table.querySelectorAll('tbody td');
  const colHeaders = table.querySelectorAll('thead th');
  const rowHeaders = table.querySelectorAll('tbody th.row-hdr');

  cells.forEach(cell => {
    cell.addEventListener('click', () => {
      // Remove previous selection
      cells.forEach(c => c.classList.remove('selected'));
      colHeaders.forEach(th => th.classList.remove('active-hdr'));
      rowHeaders.forEach(th => th.classList.remove('active-hdr'));

      // Mark current
      cell.classList.add('selected');

      const colIndex = parseInt(cell.getAttribute('data-col'), 10);
      const rowIndex = parseInt(cell.getAttribute('data-row'), 10);
      const colLetter = String.fromCharCode(65 + colIndex); // 0 -> A, 1 -> B ...
      const rowNumber = rowIndex + 1;
      const cellAddress = `${colLetter}${rowNumber}`;

      // Update headers
      if (colHeaders[colIndex + 1]) {
        colHeaders[colIndex + 1].classList.add('active-hdr');
      }
      if (rowHeaders[rowIndex]) {
        rowHeaders[rowIndex].classList.add('active-hdr');
      }

      // Read cell data
      const formulaVal = cell.getAttribute('data-formula') || cell.innerText.trim();
      const dataType = cell.getAttribute('data-type') || 'Текст';
      const dataDesc = cell.getAttribute('data-desc') || 'Звичайні текстові дані';

      nameBox.innerText = cellAddress;
      formulaBar.value = formulaVal;

      if (infoType) infoType.innerText = dataType;
      if (infoDesc) infoDesc.innerText = dataDesc;
    });
  });
}

/* 2. Interactive Formula Calculator */
function initFormulaPlayground() {
  const priceInput = document.getElementById('calc-price');
  const qtyInput = document.getElementById('calc-qty');
  const discountInput = document.getElementById('calc-discount');
  const resultCell = document.getElementById('calc-result');
  const formulaCode = document.getElementById('calc-formula-display');

  if (!priceInput || !qtyInput || !resultCell) return;

  function recalculate() {
    const price = parseFloat(priceInput.value) || 0;
    const qty = parseFloat(qtyInput.value) || 0;
    const discount = parseFloat(discountInput.value) || 0;

    // Formula: (Price * Qty) - Discount
    const total = (price * qty) * (1 - (discount / 100));
    resultCell.innerText = `${total.toFixed(2)} ₴`;

    if (formulaCode) {
      formulaCode.innerHTML = `<span style="color:#60A5FA;">=(A2 * B2)</span> * (1 - <span style="color:#FBBF24;">C2%</span>) &nbsp;➜&nbsp; <strong style="color:#34D399;">${total.toFixed(2)} ₴</strong>`;
    }
  }

  priceInput.addEventListener('input', recalculate);
  qtyInput.addEventListener('input', recalculate);
  if (discountInput) discountInput.addEventListener('input', recalculate);
}

/* 3. Interactive Quiz Component */
function initQuiz() {
  const quizContainers = document.querySelectorAll('.quiz-widget');

  quizContainers.forEach(container => {
    const buttons = container.querySelectorAll('.quiz-option');
    const feedback = container.querySelector('.quiz-feedback');

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const isCorrect = btn.getAttribute('data-correct') === 'true';
        const explanation = btn.getAttribute('data-explanation');

        // Reset state of sibling buttons
        buttons.forEach(b => {
          b.classList.remove('correct', 'wrong');
        });

        if (isCorrect) {
          btn.classList.add('correct');
          if (feedback) {
            feedback.innerHTML = `
              <div style="color: #34D399; display: flex; align-items: center; gap: 8px;">
                <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>
                <span><strong>Правильно!</strong> ${explanation || ''}</span>
              </div>
            `;
          }
        } else {
          btn.classList.add('wrong');
          if (feedback) {
            feedback.innerHTML = `
              <div style="color: #F87171; display: flex; align-items: center; gap: 8px;">
                <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
                <span><strong>Не зовсім.</strong> ${explanation || 'Спробуйте інший варіант.'}</span>
              </div>
            `;
          }
        }
      });
    });
  });
}

/* 4. Controls, Fullscreen & Shortcuts Modal */
function initModalAndControls() {
  const modal = document.getElementById('shortcuts-modal');
  const openBtn = document.getElementById('btn-shortcuts');
  const closeBtn = document.getElementById('btn-close-modal');
  const fullscreenBtn = document.getElementById('btn-fullscreen');
  const overviewBtn = document.getElementById('btn-overview');

  if (openBtn && modal) {
    openBtn.addEventListener('click', () => {
      modal.classList.add('active');
    });
  }

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => {
      modal.classList.remove('active');
    });
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
      }
    });
  }

  // Toggle Fullscreen
  if (fullscreenBtn) {
    fullscreenBtn.addEventListener('click', () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
      } else {
        if (document.exitFullscreen) {
          document.exitFullscreen();
        }
      }
    });
  }

  // Toggle Overview
  if (overviewBtn && typeof Reveal !== 'undefined') {
    overviewBtn.addEventListener('click', () => {
      Reveal.toggleOverview();
    });
  }

  // Escape key to close modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
      modal.classList.remove('active');
      e.stopPropagation();
    }
  });
}

function toggleShortcutsModal() {
  const modal = document.getElementById('shortcuts-modal');
  if (modal) {
    modal.classList.toggle('active');
  }
}
