/**
 * The mayi problem types. Their URLs are identifiers that APIs send, fixed by the
 * specification: never rename or remove a `reason`.
 */
export const mayi = {
  title: "mayi",
  description:
    "Open-source libraries for asking whether a person may do something and, when the answer is no, why. They speak the OpenID AuthZEN API.",
  repository: "https://github.com/shutthegoatup/mayi",
  specification:
    "https://github.com/shutthegoatup/mayi/blob/main/spec/README.md",
} as const;

export interface MayiProblem {
  readonly reason: "rbac" | "standing" | "entitlement" | "quota";
  readonly title: string;
  readonly meaning: string;
  /** What a client that receives it can do. */
  readonly next: string;
  readonly facts: readonly { readonly name: string; readonly means: string }[];
  readonly example: Readonly<Record<string, unknown>>;
}

export const mayiProblems: readonly MayiProblem[] = [
  {
    reason: "rbac",
    title: "Not permitted",
    meaning:
      "This person may not do this to this resource. It is also the answer for a resource that cannot be found, so it does not say whether one exists.",
    next: "Hide or disable the action. Somebody with another role may be able to do it, and nothing here can be bought or paid for.",
    facts: [],
    example: {},
  },
  {
    reason: "standing",
    title: "Billing standing does not allow this",
    meaning:
      "The person may do this, but their account is behind on paying and its billing standing blocks it for now.",
    next: "Say what is blocked, and lead to where the account is paid. Paying is never blocked.",
    facts: [
      {
        name: "standing.stage",
        means:
          "the stage the account has reached in the app’s own policy, such as read_only or locked",
      },
    ],
    example: { standing: { stage: "read_only" } },
  },
  {
    reason: "entitlement",
    title: "Not included in the plan",
    meaning:
      "The person may do this and the account is in good standing, but its plan does not include a feature the action needs.",
    next: "Show what the feature is for and which plan has it. The app knows its plans and prices; the problem does not carry them.",
    facts: [
      { name: "entitlement.feature", means: "the feature that is missing" },
    ],
    example: { entitlement: { feature: "custom_domain" } },
  },
  {
    reason: "quota",
    title: "Limit reached",
    meaning:
      "The plan includes this, but the account has used up a limit the action counts against.",
    next: "Say how much is used. The person can free some up, or the account can move to a higher limit.",
    facts: [
      { name: "quota.name", means: "the limit" },
      { name: "quota.used", means: "how much of it is used" },
      { name: "quota.hardLimit", means: "the most that can be used" },
    ],
    example: { quota: { name: "seats", used: 5, hardLimit: 5 } },
  },
];

export const mayiProblemPath = (reason: MayiProblem["reason"]) =>
  `/mayi/problems/${reason}`;
