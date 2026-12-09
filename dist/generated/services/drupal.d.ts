declare const _default: {
    readonly format: 1;
    readonly id: "drupal";
    readonly name: "Drupal";
    readonly reference: {
        readonly domain: "drupal.org";
        readonly categories: readonly ["cms"];
        readonly credentials: {};
        readonly surfaces: {
            readonly api: {
                readonly type: "discovery";
                readonly url: "https://www.drupal.org/docs/core-modules-and-themes/core-modules/jsonapi-module";
            };
        };
        readonly sources: {
            readonly api: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://www.drupal.org/docs/core-modules-and-themes/core-modules/jsonapi-module", "https://www.drupal.org/docs/core-modules-and-themes/core-modules/jsonapi-module/what-jsonapi-doesnt-do", "https://www.drupal.org/docs/core-modules-and-themes/core-modules/jsonapi-module/security-considerations"];
                readonly quote: "The Drupal core JSON:API module implements the JSON:API spec for Drupal entities.";
            };
            readonly credentials: {
                readonly read: "2026-12-08";
                readonly from: readonly ["https://www.drupal.org/docs/core-modules-and-themes/core-modules/jsonapi-module/creating-new-resources-post"];
                readonly quote: "Enable the HTTP Basic Authentication";
            };
        };
        readonly gaps: readonly [{
            readonly surface: "api";
            readonly needs: "api.drupal_positive_site_protected_read";
            readonly detail: "The site owner supplies an HTTPS installation URL, chooses enabled authentication modules, and assigns access to entity types, bundles and fields. Public entities can read successfully without authentication. Verify a known private resource with a limited API role, both authenticated and anonymously, before defining a credential check. JSON:API entities do not provide a universal current-user or login endpoint.";
        }];
    };
};
export default _default;
