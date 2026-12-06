# blog.no42.org

Served with :heart: from 🇪🇺.

## Tests

All tests run against the local container.
Start it with `make build` and `make run`, and stop it with `make stop`.

- `make smoke` checks status codes and headers of a few URLs.
- `make test-links` checks every link and anchor inside the blog. It runs offline.
- `make test-browser` opens every page in Chromium. It fails on a JavaScript error or a resource that does not load.
- `make test-links-external` checks the links that leave the blog. CI runs it once a week, not on pull requests.
