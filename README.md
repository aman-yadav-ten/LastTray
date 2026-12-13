# LastTray

An end-of-day pickup planner for independent food shops. Built for Rack It Up 2026, Local Business & Commerce.

Open index.html directly or visit [the live planner](https://aman-yadav-ten.github.io/LastTray/). No packages, account or server needed.

### Reproduce the example

1. Load the fictional sample. The shop has 12 samosas, a ₹10 floor and an 8 pm cutoff. Ravi takes eight for ₹96. Neither six-piece order fits after him. Ali is late and Riya offers too little.
2. LastTray selects Meera (₹84) and Arun (₹78). That is ₹162 for 12, a potential ₹66 improvement before costs.
3. Remove Arun. The best option becomes Ravi. Extend the cutoff to 20:30 and Ali can join him for ₹160 total.
4. Review Hindi or English messages and export the decision list. Use Clear to remove the active list.

### How it works

Each request is indivisible. An exact 0/1 knapsack pass visits capacities in descending order to prevent reuse. At equal revenue it prefers more pieces. The first-come baseline applies the same price and time constraints. Both run locally, with up to 60 requests and 5,000 pieces. The app stores a single list in localStorage when available. No analytics or external requests from the app.

Use one product and one day at a time. Enter only unconfirmed requests. Remove expired ones manually. The app does not manage reservations, send messages, collect payments or verify collections. Sales estimates assume every selected customer arrives.

### Verification

Run `node test.cjs` to compare 200 deterministic cases with exhaustive subset enumeration. The demo uses fictional data and the displayed gain is not a measured sales claim.
