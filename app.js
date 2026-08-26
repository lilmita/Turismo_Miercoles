document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const clearSearch = document.getElementById('clearSearch');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.destination-card');
    const noResults = document.getElementById('noResults');
    const countTotal = document.getElementById('countTotal');

    let currentFilter = 'all';
    let searchQuery = '';

    function filterDestinations() {
        let visibleCount = 0;
        const query = searchQuery.trim().toLowerCase();

        cards.forEach(card => {
            const cardContinent = card.dataset.continent;
            const name = card.querySelector('.destination-name').textContent.toLowerCase();
            const country = card.querySelector('.destination-country').textContent.toLowerCase();
            const desc = card.querySelector('.destination-desc').textContent.toLowerCase();

            const matchesContinent = (currentFilter === 'all' || cardContinent === currentFilter);
            const matchesSearch = query === '' || name.includes(query) || country.includes(query) || desc.includes(query);

            if (matchesContinent && matchesSearch) {
                card.style.display = 'flex';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });

        if (noResults) {
            noResults.style.display = visibleCount === 0 ? 'flex' : 'none';
        }

        if (countTotal && currentFilter === 'all' && query === '') {
            countTotal.textContent = cards.length;
        }
    }

    // Search input handler
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            if (clearSearch) {
                clearSearch.style.display = searchQuery ? 'block' : 'none';
            }
            filterDestinations();
        });
    }

    // Clear search handler
    if (clearSearch) {
        clearSearch.addEventListener('click', () => {
            searchInput.value = '';
            searchQuery = '';
            clearSearch.style.display = 'none';
            searchInput.focus();
            filterDestinations();
        });
    }

    // Filter button handlers
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            filterDestinations();
        });
    });
});
