declare const _default: {
    readonly format: 1;
    readonly id: "google-maps";
    readonly name: "Google Maps";
    readonly reference: {
        readonly domain: "google.com";
        readonly categories: readonly ["infrastructure"];
        readonly settings: readonly [{
            readonly id: "place_id";
            readonly label: "Place ID";
            readonly pattern: "^[A-Za-z0-9_-]{1,256}$";
            readonly placeholder: "ChIJj61dQgK6j4AR4GeTYWZsKWw";
            readonly help: "Enter one place ID of up to 256 characters for this setup.";
        }];
        readonly credentials: {
            readonly api_key: {
                readonly type: "secret";
                readonly label: "Google Maps Platform API key";
                readonly permissions: "Enable Places API (New) on a billing-enabled project and restrict the server key to that API. Place Details uses the IDs Only field mask.";
                readonly fields: readonly [{
                    readonly id: "key";
                    readonly label: "API key";
                    readonly secret: true;
                }];
            };
        };
        readonly surfaces: {
            readonly api: {
                readonly type: "actions";
                readonly base_url: "https://places.googleapis.com";
                readonly headers: {
                    readonly "X-Goog-FieldMask": "id";
                };
                readonly accepts: readonly [{
                    readonly credential: "api_key";
                    readonly send: {
                        readonly header: "X-Goog-Api-Key";
                        readonly value: "{key}";
                    };
                }];
                readonly check: {
                    readonly request: "GET /v1/places/{place_id}";
                    readonly response_fields: readonly ["id"];
                };
                readonly actions: readonly [{
                    readonly name: "get_place_id";
                    readonly request: "GET /v1/places/{place_id}";
                    readonly summary: "Read only the ID of the configured place from Places API (New).";
                }];
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.google.com/maps/documentation/places/web-service/place-details", "https://developers.google.com/maps/documentation/places/web-service/reference/rest/v1/places/get", "https://developers.google.com/maps/documentation/places/web-service/place-id"];
                readonly quote: "X-Goog-FieldMask";
            };
            readonly credentials: {
                readonly read: "2026-12-07";
                readonly from: readonly ["https://developers.google.com/maps/documentation/places/web-service/place-details", "https://developers.google.com/maps/api-security-best-practices"];
                readonly quote: "X-Goog-Api-Key";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.google_maps_owner_request";
            readonly detail: "Verify the fixed field mask with a restricted Places API (New) project key.";
        }];
    };
};
export default _default;
