document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const toolCards = document.querySelectorAll('.tool-card');
    const noResults = document.getElementById('noResults');

    searchInput.addEventListener('input', (e) => {
        const filter = e.target.value.toLowerCase().trim();
        let hasMatches = false;

        toolCards.forEach(card => {
            const name = card.querySelector('.tool-name').textContent.toLowerCase();
            const desc = card.querySelector('.tool-desc').textContent.toLowerCase();

            // الفلترة بالاسم أو الوصف
            if (name.includes(filter) || desc.includes(filter)) {
                card.style.display = 'flex';
                hasMatches = true;
            } else {
                card.style.display = 'none';
            }
        });

        // تحكم في ظهور رسالة "ما في نتائج"
        if (hasMatches) {
            noResults.classList.add('hidden');
        } else {
            noResults.classList.remove('hidden');
        }
    });
});