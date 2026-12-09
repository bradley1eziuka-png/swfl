// Centralized slug type for the six services — used by route typing and
// by the services data module so a mistyped slug fails typecheck.

export type ServiceSlug =
  | "junk-removal"
  | "debris-removal"
  | "appliance-removal"
  | "property-cleanouts"
  | "furniture-removal"
  | "general-hauling";
