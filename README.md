# CrimeSearch

An interactive dashboard for exploring UK crime data across multiple postcodes and date ranges using the UK Police Data and Get The Data APIs.

## Getting Started

### Prerequisites

The project was developed and tested using:

- Node.js v24.22.3
- Yarn v4.19.0

### Installation

Clone the repository:

```bash
git clone <repository-url>
cd <repository-folder>
```

Install dependencies:

```bash
yarn install
```

### Run the application

```bash
yarn dev
```

### Production build

```bash
yarn build
```

### Run tests

```bash
yarn test
```

To run tests in watch mode:

```bash
yarn test:watch
```

## Features

- Search multiple comma-separated UK postcodes and date ranges.
- Shareable searches through URL parameters.
- Crime statistics grouped by category and outcome status.
- Interactive crime table with clickable cells and dropdown filters.
- Combined filters with synchronised overview statistics.
- Client-side pagination.
- Input validation, loading, error and empty states.

## Technology Choices

- React and TypeScript
- Vite
- TanStack Query
- TanStack Table
- React Router
- Tailwind CSS
- Vitest

## Architecture and Data Flow

Before choosing the libraries, I explored both APIs to understand their response structures and limitations. The postcode API is used to resolve postcodes into geographical coordinates, and the Police API requires a separate request for each location and month.

The URL acts as the source of truth for submitted search criteria, while draft form values are kept in local state. This avoids duplicating submitted search state, allows searches to be restored on page load and prevents API requests while the user is typing.

TanStack Query manages server state, while column filter state is shared between the table and overview. Filtered records and aggregated statistics are derived from the fetched data rather than stored separately.

Since the client-side state is relatively simple, I didn't see a need to introduce a global state management library such as Zustand.

## Testing

Unit tests focus on the core data-processing logic:

- getMonths: inclusive date ranges, single months, year transitions and reversed date ranges.
- calculateCrimeStats: total crime counts, aggregation by category and outcome status, missing outcomes and empty datasets.
- filterCrimes: individual and combined filters, missing outcomes, empty datasets and filters with no matching records.

The tests use manually constructed crime records as inputs to pure utility functions, without mocking API responses or relying on external services.

## Trade-offs

### 1. Data fetching and caching

I initially considered using Promise.allSettled to allow successful results to be displayed even when some requests failed. However, I also wanted to avoid fetching the same data again when a user extended an existing date range.

I chose TanStack Query's useQueries to manage caching, loading states and errors independently for each request. Both postcode and crime queries have a 24-hour stale time.

The downside is additional complexity when combining query results and managing their states. Since useQueries does not automatically limit concurrent requests, searching multiple postcodes across a large date range could generate a high number of simultaneous API requests. With more time, I would introduce a concurrency limit.

### 2. Shared filtering

I initially used TanStack Table's built-in filtering but realised that the crime overview also needed access to the filtered records.

I moved the filter state to the parent component and extracted the filtering logic into a separate utility. This ensures that the table and overview use the same filtered dataset and keeps the filtering logic independently testable.

The trade-off is maintaining custom filtering logic and using TanStack Table's manual filtering mode instead of its built-in filtering functionality.

### 3. Client-side pagination

The Police API returns crime records for a given location and month without supporting pagination. I implemented client-side pagination to improve readability and reduce the number of DOM elements rendered at once.

The trade-off is that all fetched records are still held in memory and processed on the client when filtering and calculating statistics. This could become a performance limitation when searching multiple postcodes across large date ranges.

### 4. Data Visualisation

I considered donut charts but chose horizontal bars because there can be many crime categories and outcome statuses with long labels. Horizontal bars make the labels easier to read and the values easier to compare.

Given the time constraint, I implemented them using CSS rather than introducing a charting library. This reduced implementation complexity and avoided an additional dependency, at the cost of features such as interactive tooltips and advanced chart customisation.

### 5. Table over map

Given the two-hour time constraint, I chose a table over an interactive map because I felt I could deliver a more complete search and filtering experience. The trade-off is that users cannot visually explore geographical crime patterns or identify crime hotspots.

I chose TanStack Table because I was already familiar with it, and it allowed me to implement pagination and filter controls without building everything from scratch. Although this introduced another dependency, it saved development time.

## UX Prioritisation

During manual testing, I noticed that relying solely on clickable table cells made filtering inconvenient with paginated results. A user searching multiple postcodes might need to navigate through many pages to find the postcode they wanted to filter by.

I added dropdown filters using the existing shared filter state, without introducing additional dependencies or API requests.

Given the time constraint, I felt that improving the core search and filtering experience was more valuable than implementing optional features such as search history or dark mode.

## Known Limitations and Future Improvements

### One Thing I Am Not Happy With

One thing I am not fully happy with is how overlapping postcode search areas are handled.

The Police API returns crimes within a radius of the supplied coordinates rather than crimes belonging exclusively to a specific postcode.

During testing with two nearby Cambridge postcodes (CB2 1SJ and CB2 1ST), the API returned 729 and 718 records respectively. All 718 records from the second postcode were also present in the first postcode's results, causing the aggregated statistics to count the same crimes more than once.

Simply removing duplicates would risk losing the association between a crime and one of the searched postcodes, which would affect filtering.

With more time, I would deduplicate crime records using their identifiers while preserving their associations with all relevant searched postcodes.

## Future Improvements

- Limit the number of postcodes and the date range to prevent excessively large searches.
- Introduce a concurrency limit to control the number of simultaneous API requests.
- Normalise and deduplicate postcodes before fetching data to improve cache reuse and avoid unnecessary requests.
- Validate search parameters directly from the URL, including missing parameters, invalid month formats and reversed date ranges.
- Prevent searches for future months and improve handling of unpublished crime data. The application currently defaults to the current month as required, although data for that month may not yet be available.
- Add component integration and end-to-end tests to cover user interactions and the complete search and filtering workflow.
- Further refine the responsive layout and visual presentation, particularly the crime table and overview on smaller screens.

The application defaults to the current month as required, although crime data for that month may not yet have been published.

## Data Sources

- [UK Police Data API](https://data.police.uk/docs/)
- [Get The Data – Open Postcode Geo API](https://www.getthedata.com/open-postcode-geo-api)

Crime locations are approximate. The postcode displayed in the table represents the searched postcode rather than the exact postcode where the crime occurred.
