import { buildHomeView, buildSearchResultsView  } from "../views/homeViews.js";
import { fetchHousesFiltered } from "../services/houseServices.js";
import { buildErrorView } from "../views/errorViews.js";

export function getHome(mainContent) {
    const { layout, form, titleInput, locationInput, resultsContainer } = buildHomeView();

    function performSearch(skip = 0) {
        const searchTitle = titleInput.value.trim() || null;
        const searchLocation = locationInput.value.trim() || null;
        const limit = 5;

        fetchHousesFiltered(searchTitle, searchLocation, skip, limit)
            .then(data => {
                const { layout: resultsLayout, prevBtn, nextBtn } = buildSearchResultsView(data.houses, skip, limit);
                if (prevBtn) prevBtn.addEventListener('click', () => performSearch(skip - limit));
                if (nextBtn) nextBtn.addEventListener('click', () => performSearch(skip + limit));

                resultsContainer.replaceChildren(resultsLayout);
            })
            .catch(err => {
                console.error(err);
                resultsContainer.replaceChildren(buildErrorView(err))
            });
    }

    form.addEventListener('submit', e => {
        e.preventDefault();
        performSearch(0);
    });

    mainContent.replaceChildren(layout);
}