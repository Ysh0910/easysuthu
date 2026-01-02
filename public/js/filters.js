// Filter and Search Functionality
document.addEventListener('DOMContentLoaded', function() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const listingLinks = document.querySelectorAll('.listing-link');
    const listingsContainer = document.getElementById('listingsContainer');
    
    let activeFilter = 'all';

    // Filter button click handler
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Get filter value
            activeFilter = this.getAttribute('data-filter');
            
            // Apply filter
            applyFilter(activeFilter);
        });
    });

    function applyFilter(filter) {
        let visibleCount = 0;

        listingLinks.forEach(link => {
            const title = link.getAttribute('data-title');
            const location = link.getAttribute('data-location');
            const country = link.getAttribute('data-country');
            
            let shouldShow = false;

            if (filter === 'all') {
                shouldShow = true;
            } else {
                // Check if the listing matches the filter
                const searchText = `${title} ${location} ${country}`;
                
                switch(filter) {
                    case 'rooms':
                        shouldShow = searchText.includes('room') || searchText.includes('apartment') || searchText.includes('suite');
                        break;
                    case 'iconic':
                        shouldShow = searchText.includes('city') || searchText.includes('urban') || searchText.includes('downtown');
                        break;
                    case 'mountains':
                        shouldShow = searchText.includes('mountain') || searchText.includes('hill') || searchText.includes('peak');
                        break;
                    case 'castles':
                        shouldShow = searchText.includes('castle') || searchText.includes('palace') || searchText.includes('fort');
                        break;
                    case 'pools':
                        shouldShow = searchText.includes('pool') || searchText.includes('swimming');
                        break;
                    case 'camping':
                        shouldShow = searchText.includes('camp') || searchText.includes('tent') || searchText.includes('outdoor');
                        break;
                    case 'farms':
                        shouldShow = searchText.includes('farm') || searchText.includes('ranch') || searchText.includes('countryside');
                        break;
                    case 'arctic':
                        shouldShow = searchText.includes('arctic') || searchText.includes('snow') || searchText.includes('ice') || searchText.includes('winter');
                        break;
                    case 'domes':
                        shouldShow = searchText.includes('dome') || searchText.includes('geodesic');
                        break;
                    case 'boats':
                        shouldShow = searchText.includes('boat') || searchText.includes('yacht') || searchText.includes('ship') || searchText.includes('cruise');
                        break;
                }
            }

            if (shouldShow) {
                link.style.display = 'block';
                visibleCount++;
            } else {
                link.style.display = 'none';
            }
        });

        // Show message if no listings found
        showNoResultsMessage(visibleCount);
    }

    function showNoResultsMessage(count) {
        let noResultsMsg = document.querySelector('.no-results-message');
        
        if (count === 0) {
            if (!noResultsMsg) {
                noResultsMsg = document.createElement('div');
                noResultsMsg.className = 'col-12 no-results-message';
                noResultsMsg.innerHTML = '<p class="text-center text-muted">No listings found for this filter. Try another category!</p>';
                listingsContainer.appendChild(noResultsMsg);
            }
        } else {
            if (noResultsMsg) {
                noResultsMsg.remove();
            }
        }
    }

    // Set "Trending" as active by default
    const trendingBtn = document.querySelector('.filter-btn[data-filter="all"]');
    if (trendingBtn) {
        trendingBtn.classList.add('active');
    }
});
