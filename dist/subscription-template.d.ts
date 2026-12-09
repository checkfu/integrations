export declare const subscriptionRequestPattern: RegExp;
export declare const subscriptionJsonMediaType: RegExp;
export declare const subscriptionLookupPattern: RegExp;
export declare const subscriptionResponseFieldPattern: RegExp;
export declare function subscriptionPath(template: unknown, pattern?: RegExp): readonly string[] | undefined;
export declare function isSubscriptionLookup(template: unknown): template is string;
export declare function hasExactValue(value: unknown, template: string): boolean;
