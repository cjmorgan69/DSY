"use strict";

/*
 * Every team roster page, keyed by its folder name.
 *
 * To add a team: create its folder with a copy of any team's
 * short index.html (changing DSY_ROSTER_TEAM_ID), then add a
 * line here. Teams in the same cluster share an Apps Script.
 */

const TEST_API =
    "https://script.google.com/macros/s/AKfycbzaCWo3gQx98GlPVAhDPlxF0f6rvWvTr9EYC1jr44OorKneClDHERHUTcPivV9ENlhDPA/exec";

const LOWEREYRE_API =
    "https://script.google.com/macros/s/AKfycbxEboPS9reZI5OpUMdlriag0QeAJzIyXFZ2Jy0z_4qBJLEK054R5bDcJgyWAW2YSP6l/exec";

const CENTRALEYRE_API =
    "https://script.google.com/macros/s/AKfycbwbeUGYW4VaBC8i0k228ASyRQt-B4_7pKKr5F3O5L-CrCmTH0hnx48pN7QTqkjXrfwRDA/exec";

const WESTCOAST_API =
    "https://script.google.com/macros/s/AKfycbxrcfdjF7kUZQBkHuw2mqrYXhqz54VrK9Agv-zzOyBG8BbAbC-lrDkY6zGK91VAwB_z/exec";

/*
 * Optional page features, on for every team (see roster.js):
 * - savedRoster:     show the last roster at once while updating
 * - loadingMessages: quote or tip while the roster loads
 * - reliableCancel:  cancel shows at once and retries until confirmed
 * - editBooking:     Edit button in My bookings (needs Apps Script v4)
 * - messageBadge:    count of new team messages on the Team
 *                    messages button
 * - myHours:         My hours button (rolling 4-week total)
 * - teamHours:       Team hours in Manager controls (manager password;
 *                    needs verifyManagerPassword in the Apps Script)
 * - flexInfo:        meaning of each flexibility code under the list,
 *                    with a More info grid (PRO-295 v1.1)
 * - sectionLayout:   Home, Roster and Book a shift screens; Manager
 *                    controls at the bottom of Home
 * - flexZ:           Z in the flexibility list; a single AR on Z
 *                    shows operational Z instead of D (needs Z
 *                    allowed in the cluster's Apps Script)
 * - tapToBook:       the 7 days tab shows the sheet on the page;
 *                    "Pick a shift" then tap the first and last hour
 *                    to fill in Book a shift (needs sectionLayout;
 *                    Summer Bay trial 2 Dec 2026, every team 3 Dec 2026)
 * To try a new feature on one team first, give that team its own
 * "features" list instead.
 */
const STANDARD_FEATURES = [
    "savedRoster",
    "loadingMessages",
    "reliableCancel",
    "editBooking",
    "flexZ",
    "messageBadge",
    "myHours",
    "teamHours",
    "flexInfo",
    "sectionLayout"
];

/*
 * Teams on the new Supabase roster (backend: "supabase"; Lower Eyre and
 * Central Eyre since 18 Nov 2026, West Coast since 19 Nov 2026). Their pages need sign-in and load
 * roster-supabase.js; the dashboards read them from Supabase
 * (roster-data.js). apiUrl stays so a team can be switched back by
 * removing backend. No "savedRoster": it was there because the Apps
 * Script was slow (owner, 17 Nov 2026).
 */
// tapToBook: every team since 3 Dec 2026 (owner), after the Summer Bay trial.
const NEW_ROSTER_FEATURES = [
    ...STANDARD_FEATURES.filter(name => name !== "savedRoster"),
    "tapToBook"
];

const ROSTER_TEAM_LIST = {
    // Lower Eyre (plus the test roster)
    // Summer Bay runs on the new Supabase roster (sign-in needed); its
    // page also loads roster-supabase.js. apiUrl is not used by it.
    test: {
        name: "Summer Bay",
        cluster: "Lower Eyre",
        apiUrl: TEST_API,
        backend: "supabase",
        // Test roster only: managers get a "Pretend this roster is live"
        // switch to see the live messages. Emails still go to the trial
        // address only.
        testTeam: true,
        // No "savedRoster" (last roster shown from the device while it
        // updates): that was for the slow Apps Script (owner, 17 Nov 2026).
        features: NEW_ROSTER_FEATURES
    },
    tumbybay: { name: "Tumby Bay", cluster: "Lower Eyre", apiUrl: LOWEREYRE_API, backend: "supabase", features: NEW_ROSTER_FEATURES },
    portneill: { name: "Port Neill", cluster: "Lower Eyre", apiUrl: LOWEREYRE_API, backend: "supabase", features: NEW_ROSTER_FEATURES },
    cummins: { name: "Cummins", cluster: "Lower Eyre", apiUrl: LOWEREYRE_API, backend: "supabase", features: NEW_ROSTER_FEATURES },
    coffinbay: { name: "Coffin Bay", cluster: "Lower Eyre", apiUrl: LOWEREYRE_API, backend: "supabase", features: NEW_ROSTER_FEATURES },

    // Central Eyre
    cleve: { name: "Cleve", cluster: "Central Eyre", apiUrl: CENTRALEYRE_API, backend: "supabase", features: NEW_ROSTER_FEATURES },
    cowell: { name: "Cowell", cluster: "Central Eyre", apiUrl: CENTRALEYRE_API, backend: "supabase", features: NEW_ROSTER_FEATURES },
    elliston: { name: "Elliston", cluster: "Central Eyre", apiUrl: CENTRALEYRE_API, backend: "supabase", features: NEW_ROSTER_FEATURES },
    lock: { name: "Lock", cluster: "Central Eyre", apiUrl: CENTRALEYRE_API, backend: "supabase", features: NEW_ROSTER_FEATURES },

    // West Coast
    kimba: { name: "Kimba", cluster: "West Coast", apiUrl: WESTCOAST_API, backend: "supabase", features: NEW_ROSTER_FEATURES },
    port_kenny: { name: "Port Kenny", cluster: "West Coast", apiUrl: WESTCOAST_API, backend: "supabase", features: NEW_ROSTER_FEATURES },
    streakybay: { name: "Streaky Bay", cluster: "West Coast", apiUrl: WESTCOAST_API, backend: "supabase", features: NEW_ROSTER_FEATURES },
    wudinna: { name: "Wudinna", cluster: "West Coast", apiUrl: WESTCOAST_API, backend: "supabase", features: NEW_ROSTER_FEATURES }
};

window.DSY_ROSTER_TEAMS = Object.freeze(
    Object.fromEntries(
        Object.entries(ROSTER_TEAM_LIST).map(([id, team]) => [
            id,
            Object.freeze({ features: STANDARD_FEATURES, ...team })
        ])
    )
);
