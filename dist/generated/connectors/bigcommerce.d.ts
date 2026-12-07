declare const _default: {
    readonly name: "BigCommerce";
    readonly mcp: {
        readonly url: "https://docs.bigcommerce.com/mcp";
    };
    readonly credentials: {};
    readonly settings: readonly [{
        readonly id: "store_hash";
        readonly label: "BigCommerce store hash";
        readonly pattern: "^[A-Za-z0-9]+$";
        readonly help: "Copy the permanent store ID from the API Path in the store-level API account. Enter only the segment after /stores/.";
    }];
};
export default _default;
export declare const preset: {
    readonly name: "BigCommerce";
    readonly mcp: {
        readonly url: "https://docs.bigcommerce.com/mcp";
        readonly auth: readonly [];
    };
};
