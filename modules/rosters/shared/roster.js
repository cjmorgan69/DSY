"use strict";

/*
 * Shared roster page for every team.
 *
 * Each team's index.html sets window.DSY_ROSTER_TEAM_ID and loads
 * teams.js (the list of teams), roster.css and this file. Edit here
 * once and every team picks up the change.
 */

(function insertRosterLayout() {
    const layout = `
    <div class="container">
        <header>
            <div class="brand">
                <div class="brand-icon">🗓</div>
                <div>
                    <h1>Crew Shift Roster</h1>
                    <p id="teamSubtitle">Loading team roster…</p>
                </div>
            </div>

            <div class="header-controls">
                <span id="teamBadge" class="team-badge"></span>

                <div class="user-section">
                    <label for="nameInput">Name:</label>
                    <input
                        id="nameInput"
                        type="text"
                        maxlength="80"
                        autocomplete="name"
                        placeholder="Your name"
                    >
                </div>

                <div class="user-section">
                    <label for="clinicalLevelSelect">Clinical level:</label>
                    <select id="clinicalLevelSelect" required>
                        <option value="">Select level</option>
                        <option value="PARA">PARA</option>
                        <option value="AO">AO</option>
                        <option value="AR">AR</option>
                        <option value="AA">AA</option>
                        <option value="REC">REC — Recruit</option>
                    </select>
                </div>
            </div>
        </header>

        <div
            id="connectionStatus"
            class="connection-status"
            aria-live="polite"
        >
            Connecting to the roster…
        </div>

        <div
            id="savedRosterNotice"
            class="saved-roster-notice"
            role="status"
            aria-live="polite"
            hidden
        ></div>

        <figure id="loadingCard" class="loading-card" aria-live="polite" hidden>
            <blockquote id="loadingCardText" class="loading-card-text"></blockquote>
            <figcaption id="loadingCardSource" class="loading-card-source"></figcaption>
        </figure>

        <section class="card">
            <button
                id="viewRosterButton"
                class="btn-secondary roster-launch-button"
                type="button"
                disabled
            >
                📋 View Team Roster — Next 7 Days
            </button>

            <h2 class="card-title">Book a shift</h2>

            <div class="form-grid">
                <div class="field">
                    <label for="bookingDateInput">Start date</label>
                    <input id="bookingDateInput" type="date">
                </div>

                <div class="field">
                    <label for="startTimeSelect">Start time</label>
                    <select id="startTimeSelect">
                        <option value="">Select start time</option>
                    </select>
                </div>

                <div class="field">
                    <label for="finishTimeSelect">Finish time</label>
                    <select id="finishTimeSelect" disabled>
                        <option value="">Select a start time first</option>
                    </select>
                </div>

                <div class="field">
                    <label for="restrictionSelect">Flexibility restriction</label>

                    <select
                        id="restrictionSelect"
                        aria-describedby="restrictionHelp"
                    >
                        <option value="N" selected>N — No restriction</option>
                        <option value="A">A</option>
                        <option value="B">B</option>
                        <option value="C">C</option>
                    </select>

                    <small id="restrictionHelp" class="field-help">
                        Optional: leave N selected for no restriction,
                        or choose A, B or C. Operational restrictions
                        are calculated separately.
                    </small>
                </div>
            </div>

            <div
                id="bookingSummary"
                class="booking-summary"
                aria-live="polite"
            ></div>

            <!-- Hard-copy status stays visible to everyone. -->
            <div class="roster-submission-manager">
                <div>
                    <strong>Roster Submission Status</strong>
                    <p id="rosterSubmissionStatus" aria-live="polite">
                        Checking submitted roster status…
                    </p>
                </div>
            </div>

            <!-- Everyday booking controls remain outside the manager panel. -->
                        <div class="action-bar">
                <button
                    id="bookButton"
                    class="btn-primary"
                    type="button"
                    disabled
                >
                    Confirm shift
                </button>

                <button
                    id="messagesButton"
                    class="btn-secondary"
                    type="button"
                >
                    Team messages
                    <span
                        id="messagesBadge"
                        class="messages-badge"
                        aria-hidden="true"
                        hidden
                    ></span>
                </button>

                <button
                    id="refreshButton"
                    class="btn-secondary"
                    type="button"
                >
                   
                    Refresh roster
                </button>

                <button
                    id="myBookingsButton"
                    class="btn-secondary"
                    type="button"
                >
                    My bookings
                </button>
            </div>

            <!-- No "open" attribute: manager controls start collapsed. -->
            <details
                id="managerControlsPanel"
                class="manager-controls-panel"
            >
                <summary>Manager controls</summary>

                <div class="manager-controls-content">
                    <div class="action-bar">
                        <button
                            id="countryRosterViewButton"
                            class="btn-primary"
                            type="button"
                            disabled
                        >
                            Open Country Rostering PDF view — 7 days
                        </button>
                    </div>

                    <p class="field-help">
                        Print the 7-day roster for Country Rostering from the PDF view, then
                        use its <strong>Mark as sent</strong> button to move the hard-copy
                        cut-off to the end of those 7 days. Use the buttons below only to
                        correct or reset the cut-off. Each change requires the roster
                        manager password.
                    </p>

                    <div class="action-bar">
                        <button
                            id="editRosterSentUntilButton"
                            class="btn-secondary"
                            type="button"
                            disabled
                        >
                            Edit sent cut-off
                        </button>

                        <button
                            id="resetRosterSentButton"
                            class="btn-danger"
                            type="button"
                            disabled
                        >
                            Reset sent status
                        </button>
                    </div>

                    <section
                        id="rosterSentUntilEditor"
                        class="notice"
                        aria-labelledby="rosterSentUntilEditorTitle"
                        hidden
                    >
                        <h3 id="rosterSentUntilEditorTitle">
                            Set hard-copy roster sent cut-off
                        </h3>

                        <p id="rosterSentUntilTimezoneHelp"></p>

                        <form id="rosterSentUntilForm">
                            <div class="form-grid">
                                <div class="field">
                                    <label for="rosterSentUntilDateInput">
                                        Roster sent up until — date
                                    </label>

                                    <input
                                        id="rosterSentUntilDateInput"
                                        type="date"
                                        required
                                        data-roster-manager-control
                                    >
                                </div>

                                <div class="field">
                                    <label for="rosterSentUntilHourSelect">
                                        Roster sent up until — time
                                    </label>

                                    <select
                                        id="rosterSentUntilHourSelect"
                                        required
                                        data-roster-manager-control
                                    >
                                        <option value="">Select hour</option>
                                    </select>
                                </div>
                            </div>

                            <p class="field-help">
                                Select the exact point up to which the hard-copy roster has
                                been sent to Country Rostering. For example, selecting
                                <strong>Wednesday 14 October at 08:00</strong> means changes
                                affecting any shift that starts before 08:00 require notification.
                                A shift starting exactly at 08:00 is outside the sent roster.
                            </p>

                            <div class="action-bar">
                                <button
                                    id="saveRosterSentUntilButton"
                                    class="btn-primary"
                                    type="submit"
                                    data-roster-manager-control
                                >
                                    Save sent cut-off
                                </button>

                                <button
                                    id="closeRosterSentUntilEditorButton"
                                    class="btn-secondary"
                                    type="button"
                                    data-roster-manager-control
                                >
                                    Close editor
                                </button>
                            </div>
                        </form>
                    </section>
                </div>
            </details>
        </section>

        <div class="view-switcher">
            <button
                id="timelineTab"
                class="view-tab active"
                type="button"
            >
                Timeline
            </button>

            <button
                id="listTab"
                class="view-tab"
                type="button"
            >
                Booking list
            </button>
        </div>

        <section id="timelineSection">
            <div class="calendar-header">
                <div>
                    <h2>Roster coverage</h2>
                    <p>
                       Roster days run from 08:00 until 07:59 the following morning.
Coverage excludes observers.
                    </p>
                </div>

                <div class="calendar-actions">
                    <button
                        id="expandAllButton"
                        class="btn-secondary"
                        type="button"
                    >
                        Expand all
                    </button>

                    <button
                        id="collapseAllButton"
                        class="btn-secondary"
                        type="button"
                    >
                        Collapse all
                    </button>
                </div>
            </div>

            <main id="calendarElement" class="calendar-grid"></main>
        </section>

        <section id="listSection" class="card table-card">
            <div class="table-toolbar">
                <strong>All active bookings</strong>

                <input
                    id="searchInput"
                    class="search-input"
                    type="search"
                    placeholder="Search bookings"
                    aria-label="Search bookings"
                >
            </div>

            <div class="table-wrapper">
                <table>
                    <thead>
                        <tr>
                            <th>Crew member</th>
                            <th>Clinical level</th>
                            <th>Flexibility</th>
                            <th>Operational*</th>
                            <th>Start</th>
                            <th>Finish</th>
                            <th>Duration</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody id="bookingTableBody"></tbody>
                </table>
            </div>

            <p class="field-help">
                *Operational codes describe the crew and may change during
                a shift. REC is an observer and does not change the code.
                Review means clinical information is missing or unrecognised.
            </p>
        </section>
    </div>

    <div id="bookingsModal" class="modal-overlay">
        <div
            class="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="bookingsModalTitle"
        >
            <div class="modal-header">
                <h3 id="bookingsModalTitle">My upcoming bookings</h3>

                <button
                    id="closeModalButton"
                    class="btn-secondary btn-small"
                    type="button"
                >
                    Close
                </button>
            </div>

            <div id="myBookingsList"></div>
        </div>
    </div>

    <div id="messagesModal" class="modal-overlay">
        <div
            class="modal message-board-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="messagesModalTitle"
        >
            <div class="modal-header">
                <div>
                    <h3 id="messagesModalTitle">Team messages</h3>

                    <p class="field-help">
                        Shared notes for the
                        <span id="messagesTeamName"></span> team.
                    </p>
                </div>

                <button
                    id="closeMessagesModalButton"
                    class="btn-secondary btn-small"
                    type="button"
                >
                    Close
                </button>
            </div>

            <p class="message-board-intro">
                Use this board for availability, leave, or roster-related
                notes. Do not post confidential patient, clinical, or personal
                information. Notes are visible to everyone using this team
                roster.
            </p>

            <form id="messageForm" class="message-form">
                <label class="field" for="messageTextInput">
                    <span>New message</span>

                    <textarea
                        id="messageTextInput"
                        maxlength="2000"
                        placeholder="Write a message for the team…"
                        aria-describedby="messageCharacterCount"
                        required
                    ></textarea>
                </label>

                <div class="message-form-footer">
                    <span
                        id="messageCharacterCount"
                        class="message-character-count"
                    >
                        0 / 2000
                    </span>

                    <div class="action-bar">
                        <button
                            id="refreshMessagesButton"
                            class="btn-secondary"
                            type="button"
                        >
                            Refresh messages
                        </button>

                        <button
                            id="postMessageButton"
                            class="btn-primary"
                            type="submit"
                        >
                            Post message
                        </button>
                    </div>
                </div>
            </form>

            <div
                id="messagesList"
                class="messages-list"
                aria-live="polite"
            ></div>
        </div>
    </div>

    <div
        id="toast"
        class="toast"
        role="status"
        aria-live="polite"
    ></div>

`;

    document.currentScript.insertAdjacentHTML("beforebegin", layout);
})();

const TEAM_CONFIG =
    (window.DSY_ROSTER_TEAMS || {})[window.DSY_ROSTER_TEAM_ID];

if (!TEAM_CONFIG) {
    document.body.textContent =
        "This roster page is not set up: team \"" +
        String(window.DSY_ROSTER_TEAM_ID) +
        "\" is missing from shared/teams.js.";

    throw new Error("Unknown roster team: " + window.DSY_ROSTER_TEAM_ID);
}

const TEAM_NAME = TEAM_CONFIG.name;

/*
 * Optional features switched on per team in teams.js, e.g.
 *   features: ["savedRoster", "loadingMessages"]
 * so they can be tried on the test roster before everyone.
 */
const TEAM_FEATURES = new Set(TEAM_CONFIG.features || []);

const APPS_SCRIPT_URL = TEAM_CONFIG.apiUrl;

/*
 * Teams with backend: "supabase" in teams.js load roster-supabase.js
 * first. It signs the person in, answers the same requests the Apps
 * Script does (callRosterApi) and fills in the name and level.
 * Manager actions are decided by the person's sign-in, not a password.
 */
const ROSTER_BACKEND = window.DSY_ROSTER_BACKEND || null;

function askManagerPassword(question) {
    return ROSTER_BACKEND ? "signed-in" : window.prompt(question);
}

        const MAX_CREW = 3;
        const HOURS_PER_DAY = 24;
        const MAX_SHIFT_HOURS = 24;
        const DAYS_TO_SHOW = 9;
        const ROSTER_START_HOUR = 8;

        const CLINICAL_LEVELS = ["PARA", "AO", "AR", "AA", "REC"];
        // Z flexibility is being trialled on teams with the "flexZ" feature.
        const FLEXIBILITY_CODES = TEAM_FEATURES.has("flexZ")
            ? ["N", "A", "B", "C", "Z"]
            : ["N", "A", "B", "C"];

        const USER_STORAGE_KEY =
            `crew-roster-user-${TEAM_NAME.toLowerCase()}`;

        const CLINICAL_STORAGE_KEY =
            `crew-roster-clinical-level-${TEAM_NAME.toLowerCase()}`;

        /*
         * OPERATIONAL RESTRICTIONS
         *
         * REC is always an observer and is excluded from calculations.
         * REC still occupies a booking place under MAX_CREW.
         *
         * No non-recruit crew: NC
         * One AR: D, or Z if that AR chose Z flexibility
         * Two or more AR, or AR with AA, without AO/PARA: E
         * AA-only operational crew: Z
         *
         * AO/PARA rules:
         * - AO/PARA alone, including with REC observers: D.
         * - AO/PARA with another non-recruit: use the first alphabetical
         *   non-recruit flexibility code in the order A, B, C, N.
         * - REC flexibility is excluded. Blank flexibility means N.
         *
         * The empty object is retained for compatibility with existing
         * timeline, list, CSV and printable-window function calls.
         */
        const OPERATIONAL_RULES = Object.freeze({});

        let currentUser = readStoredValue(USER_STORAGE_KEY).trim();

        // Tap-to-book 7-day sheet (see setupTapSheet).
        let tapSheetSection = null;
        let tapStart = null;
        let tapEnd = null;
        let tapWeekOffset = 0;
        const TAP_MAX_WEEKS_AHEAD = 8;
        // Book a Shift opened from Home: Close goes back to Home.
        let tapSheetReturnHome = false;

        let currentClinicalLevel = readStoredValue(CLINICAL_STORAGE_KEY);

        if (!CLINICAL_LEVELS.includes(currentClinicalLevel)) {
            currentClinicalLevel = "";
        }

        let events = [];
        let isLoading = false;
        let hasLoadedBookings = false;
        let submissionStatusLoaded = false;
        let rosterSentUntil = null;
        let lastCentralRosteringWarningKey = "";
        let toastTimer;
               let modalReturnFocus = null;
        let messagesModalReturnFocus = null;
        let messages = [];
        let messagesLoading = false;
        
        const nameInput = document.getElementById("nameInput");
        const clinicalLevelSelect =
            document.getElementById("clinicalLevelSelect");
        const bookingDateInput =
            document.getElementById("bookingDateInput");
        const startTimeSelect =
            document.getElementById("startTimeSelect");
        const finishTimeSelect =
            document.getElementById("finishTimeSelect");
        const restrictionSelect =
            document.getElementById("restrictionSelect");

        if (FLEXIBILITY_CODES.includes("Z")) {
            restrictionSelect.add(new Option("Z", "Z"));
            document.getElementById("restrictionHelp").textContent =
                "Optional: leave N selected for no restriction, " +
                "or choose A, B, C or Z. Operational restrictions " +
                "are calculated separately (a single AR on Z shows Z).";
        }
        const bookingSummary =
            document.getElementById("bookingSummary");
        const bookButton =
            document.getElementById("bookButton");
        const refreshButton =
            document.getElementById("refreshButton");
        const viewRosterButton =
            document.getElementById("viewRosterButton");
        const countryRosterViewButton =
            document.getElementById("countryRosterViewButton");
        const calendarElement =
            document.getElementById("calendarElement");
        const connectionStatus =
            document.getElementById("connectionStatus");
        const timelineSection =
            document.getElementById("timelineSection");
        const listSection =
            document.getElementById("listSection");
        const timelineTab =
            document.getElementById("timelineTab");
        const listTab =
            document.getElementById("listTab");
        const bookingTableBody =
            document.getElementById("bookingTableBody");
        const searchInput =
            document.getElementById("searchInput");
        const bookingsModal =
            document.getElementById("bookingsModal");
        const myBookingsList =
            document.getElementById("myBookingsList");
        const toast =
            document.getElementById("toast");
                const messagesButton =
            document.getElementById("messagesButton");

        const messagesModal =
            document.getElementById("messagesModal");

        const messagesList =
            document.getElementById("messagesList");

        const messageTextInput =
            document.getElementById("messageTextInput");

        const messageCharacterCount =
            document.getElementById("messageCharacterCount");

        const postMessageButton =
            document.getElementById("postMessageButton");

        const refreshMessagesButton =
            document.getElementById("refreshMessagesButton");

        const MESSAGE_DELETE_TOKENS_STORAGE_KEY =
            `crew-roster-message-delete-tokens-${TEAM_NAME.toLowerCase()}`;

        /*
         * New-message badge (feature "messageBadge").
         * This device remembers when the messages were last opened;
         * later notes from other people are counted on the button.
         * On a first visit, notes from the last few days count as new.
         */
        const MESSAGES_SEEN_STORAGE_KEY =
            `crew-roster-messages-seen-${TEAM_NAME.toLowerCase()}`;

        const NEW_MESSAGE_FIRST_VISIT_DAYS = 7;

        const messagesBadge =
            document.getElementById("messagesBadge");

        /*
         * Shown while the roster loads (feature "loadingMessages").
         * Edit freely: [text, source] - leave source "" for none.
         */
        const LOADING_MESSAGES = [
            ["Adopt the pace of nature: her secret is patience.", "Ralph Waldo Emerson"],
            ["Rivers know this: there is no hurry. We shall get there some day.", "A. A. Milne"],
            ["The two most powerful warriors are patience and time.", "Leo Tolstoy, War and Peace"],
            ["Great things are done by a series of small things brought together.", "Vincent van Gogh"],
            ["Alone we can do so little; together we can do so much.", "Helen Keller"],
            ["Service to others is the rent you pay for your room here on earth.", "Muhammad Ali"],
            ["How wonderful it is that nobody need wait a single moment before starting to improve the world.", "Anne Frank"],
            ["Unless someone like you cares a whole awful lot, nothing is going to get better. It's not.", "Dr. Seuss, The Lorax"],
            ["Do what you can, with what you have, where you are.", "Theodore Roosevelt"],
            ["Never doubt that a small group of thoughtful, committed citizens can change the world.", "Margaret Mead (attributed)"],
            ["No act of kindness, no matter how small, is ever wasted.", "Aesop"],
            ["Volunteers don't necessarily have the time; they just have the heart.", "Elizabeth Andrew"],
            ["Every shift you book means someone in your community isn't waiting alone.", ""],
            ["Country crews cover a lot of ground. Thank you for being part of yours.", ""],
            ["Good things come to those who wait… and to those who book early.", ""],
            ["While the roster loads: stretch, sip some water, take a breath.", ""],
            ["A full roster is a team effort. Every hour counts.", ""],
            ["Thanks for giving your time. It makes a real difference.", ""],
            ["Tip: booking recurring shifts? Your start and finish times stay selected, so just pick the next date.", ""],
            ["Tip: use the team notes board for swaps and reminders so everyone sees them.", ""],
            ["Tip: tap a day in the timeline to see who's on and where the gaps are.", ""],
            ["Tip: set your flexibility (A, B or C) when booking if you could cover another station.", ""],
            ["Tip: cancelling inside the sent hard-copy period? You may be asked to phone Country Rostering.", ""],
            ["Tip: your name and clinical level are remembered on this device.", ""]
        ];

        const SAVED_ROSTER_STORAGE_KEY =
            `crew-roster-saved-copy-${TEAM_NAME.toLowerCase()}`;

        // A saved copy older than this is not shown.
        const SAVED_ROSTER_MAX_AGE_MS = 14 * 24 * 60 * 60 * 1000;

        let displayingSavedRoster = false;
        let savedRosterTime = null;
        let loadingCardTimer = null;

        /* ----- Flexibility code explanations (feature "flexInfo") -----
         *
         * Wording from SAAS PRO-295 Volunteer Rosters v1.1
         * (effective 17/01/2023). The Z "local practice" note is the
         * lead instructor's local rule, not part of PRO-295.
         */
        const FLEX_INFO_SOURCE =
            "SAAS PRO-295 Volunteer Rosters, version 1.1, effective 17/01/2023";

        const FLEX_INFO = {
            N: {
                title: "No Restrictions",
                short: "Available for all cases, all categories, all locations.",
                // Own catchment P1–3, P4–5, P6–8; neighbouring P1–3, P4–5, P6–8.
                grid: [true, true, true, true, true, true],
                summary:
                    "Volunteer teams with No Restrictions will be available to be " +
                    "tasked to all events regardless of the category of case or location.",
                includes: [
                    "Respond to all cases, all categories, all locations.",
                    "Crews may negotiate rendezvous for long distance transfers"
                ],
                excludes: []
            },
            C: {
                title: "Local Emergency, Urgent and Routine",
                short:
                    "P1–8 in your catchment; P1–5 in neighbouring catchments " +
                    "(no neighbouring routine P6–8).",
                grid: [true, true, true, true, true, false],
                summary:
                    "Volunteer teams with Local Emergency, Urgent and Routine crewing " +
                    "restriction are available to be tasked to all category of events " +
                    "in their catchment area and emergency and urgent events in " +
                    "neighbouring catchment areas.",
                includes: [
                    "Respond to emergency and urgent events (Priority 1 to 3) in catchment area",
                    "Respond to emergency and urgent events (Priority 1 to 3) in neighbouring catchment areas",
                    "Respond to urgent events (Priority 4 & 5) in catchment area",
                    "Respond to routine events (Priority 6 to 8) both into and out of the catchment area",
                    "Respond to urgent events (Priority 4 & 5) in neighbouring catchment areas"
                ],
                excludes: [
                    "Respond to routine events (Priority 6 to 8) into and out of the neighbouring catchment areas"
                ]
            },
            B: {
                title: "Local Emergency and Urgent",
                short: "P1–5 in your catchment; P1–3 in neighbouring catchments.",
                grid: [true, true, false, true, false, false],
                summary:
                    "Volunteer teams with Local Emergency and Urgent crewing restriction " +
                    "are available to be tasked to all Priority 1 to 5 events in their " +
                    "catchment area and emergency events (Priority 1 to 3) in " +
                    "neighbouring catchment areas.",
                includes: [
                    "Respond to emergency and urgent events (Priority 1 to 3) in catchment area",
                    "Respond to emergency and urgent events (Priority 1 to 3) in neighbouring catchment areas",
                    "Respond to urgent events (Priority 4 & 5) in catchment area"
                ],
                excludes: [
                    "Respond to urgent events (Priority 4 & 5) in neighbouring catchment areas",
                    "Respond to routine events (Priority 6 to 8) both into and out of the catchment area",
                    "Respond to routine events (Priority 6 to 8) into and out of the neighbouring catchment areas"
                ]
            },
            A: {
                title: "Local Emergency",
                short: "P1–3 in your catchment and in neighbouring catchments.",
                grid: [true, false, false, true, false, false],
                summary:
                    "Volunteer teams with Local Emergency restriction have volunteers " +
                    "who are released from work to complete the case; they may " +
                    "negotiate in advance not being able to cover a (Priority 1 to 3) " +
                    "in a neighbouring catchment area. If this is negotiated, crewing " +
                    "must be resourced to cover the adjoining catchment.",
                includes: [
                    "Respond to emergency and urgent events (Priority 1 to 3) in catchment area",
                    "Respond to emergency and urgent events (Priority 1 to 3) in neighbouring catchment areas."
                ],
                excludes: [
                    "Respond to urgent events (Priority 4 & 5) in catchment area",
                    "Respond to urgent events (Priority 4 & 5) in neighbouring catchment areas",
                    "Respond to routine events (Priority 6 to 8) both into and out of the catchment area",
                    "Respond to routine events (Priority 6 to 8) into and out of the neighbouring catchment areas"
                ]
            },
            Z: {
                title: "Single Ambulance Assist",
                short:
                    "Not sent alone or as first responder, except to a confirmed " +
                    "cardiac arrest.",
                grid: null,
                gridText:
                    "Not dispatched solo or as first responder to any case except a " +
                    "confirmed cardiac arrest. RV with a qualified Ambulance Officer " +
                    "before arriving on scene.",
                summary:
                    "A (Z) restriction is a constraint applied to a single AA who can " +
                    "be dispatched to a case, and are to RV with a qualified Ambulance " +
                    "Officer prior to arriving on scene.",
                includes: [],
                excludes: [],
                notes: [
                    "A “Z” Code driver only may be used under negotiation and " +
                    "approval by SDM for MedSTAR retrievals and RFDS nurse/Mental " +
                    "Health transfers as a driver only, when no clinical contact is required.",
                    "Volunteer stations utilising this restriction cannot be dispatched " +
                    "as a solo/first responder to any case EXCEPT a confirmed cardiac arrest."
                ],
                local:
                    "Local practice (not part of PRO-295): a new AR who does not wish " +
                    "to respond on their own (except to a cardiac arrest) may choose Z. " +
                    "If someone else is on the shift with them, the roster works out " +
                    "the operational code from the whole crew instead."
            }
        };

        let flexInfoModal = null;
        let flexInfoReturnFocus = null;

        /* ----- Home, Roster and Book a shift screens (feature "sectionLayout") -----
         *
         * Moves the existing page parts into place rather than building
         * new ones, so every button keeps its own behaviour:
         * - Home: name and level, Roster and Book a shift buttons, the
         *   everyday buttons, Manager controls at the bottom;
         * - Roster screen: Timeline and 7 days (opens the printable table);
         * - Book a shift screen: sent-roster notice and the booking form.
         * Each screen has its own address (#roster, #book), so the phone's
         * back button returns Home. The page always opens on Home; after a
         * booking the Book a shift screen stays open for the next shift.
         */
        // Hours report (features "myHours", "teamHours"); see setupHoursReport.
        const HOURS_MS = 3600000;
        const MY_HOURS_WEEKS = 4;
        const TEAM_HOURS_WEEK_CHOICES = [2, 4, 6, 8];

        let hoursModal = null;
        let hoursModalBody = null;
        let hoursModalReturnFocus = null;
        let teamHoursPeriod = "4";
        let teamHoursRows = [];
        let teamHoursColumns = [];
        let teamHoursUnlocked = false;

        initialise();

        function initialise() {
            document.getElementById("teamBadge").textContent = TEAM_NAME;

            document.getElementById("teamSubtitle").textContent =
                `${TEAM_NAME} volunteer roster`;

            nameInput.value = currentUser;
            clinicalLevelSelect.value = currentClinicalLevel;
            restrictionSelect.value = "N";

            if (ROSTER_BACKEND) {
                // The signed-in person (or, for a manager, the person
                // chosen in "Booking for") replaces the typed name.
                ROSTER_BACKEND.attach({
                    nameInput,
                    clinicalLevelSelect,
                    refresh() {
                        void refreshRoster();
                    },
                    setIdentity(name, level) {
                        nameInput.value = name || "";
                        handleNameChange();
                        if (level === undefined) return;
                        clinicalLevelSelect.value =
                            CLINICAL_LEVELS.includes(level) ? level : "";
                        clinicalLevelSelect.dispatchEvent(new Event("change"));
                    }
                });
            }

            const today = startOfDay(new Date());
            bookingDateInput.min = formatDateKey(today);
            bookingDateInput.value = formatDateKey(today);

            populateStartTimes();
            populateRosterSentUntilHours();
            registerEventListeners();

            if (TEAM_FEATURES.has("savedRoster")) {
                showSavedRoster();
            }

            if (
                TEAM_FEATURES.has("myHours") ||
                TEAM_FEATURES.has("teamHours")
            ) {
                setupHoursReport();
            }

            if (TEAM_FEATURES.has("flexInfo")) {
                setupFlexInfo();
            }

            if (TEAM_FEATURES.has("sectionLayout")) {
                setupSectionLayout();

                if (TEAM_FEATURES.has("tapToBook")) {
                    setupTapSheet();
                }
            }

            if (TEAM_FEATURES.has("loadingMessages")) {
                startLoadingCard();
            }

            renderAll();

            void refreshRoster().finally(stopLoadingCard);
        }

        /* ----- Saved copy of the roster (feature "savedRoster") -----
         *
         * The last verified roster is kept on this device and shown
         * straight away on the next visit, clearly labelled, while the
         * fresh roster loads. Booking, cancelling, the PDF view and
         * manager actions stay locked until the fresh roster arrives
         * (they all require hasLoadedBookings), so nothing is ever
         * changed on the basis of the saved copy.
         */
        function saveRosterCopy(data) {
            if (!TEAM_FEATURES.has("savedRoster")) return;

            try {
                const cutoff = Date.now() - 24 * 60 * 60 * 1000;

                localStorage.setItem(
                    SAVED_ROSTER_STORAGE_KEY,
                    JSON.stringify({
                        team: TEAM_NAME,
                        savedAt: new Date().toISOString(),
                        // Only shifts that haven't long finished.
                        bookings: data.bookings.filter(booking =>
                            Date.parse(booking.end) > cutoff
                        )
                    })
                );
            } catch (error) {
                console.warn("Unable to keep a saved copy of the roster:", error);
            }
        }

        function formatSavedRosterTime(date) {
            return date.toLocaleString("en-AU", {
                weekday: "short",
                day: "numeric",
                month: "short",
                hour: "2-digit",
                minute: "2-digit",
                hour12: false
            });
        }

        function setSavedRosterNotice(text) {
            const notice = document.getElementById("savedRosterNotice");

            notice.textContent = text || "";
            notice.hidden = !text;
        }

        function showSavedRoster() {
            let saved;

            try {
                saved = JSON.parse(
                    localStorage.getItem(SAVED_ROSTER_STORAGE_KEY) || "null"
                );
            } catch (error) {
                return;
            }

            const savedAt = new Date(saved?.savedAt);

            if (
                !saved ||
                !Array.isArray(saved.bookings) ||
                normaliseName(saved.team) !== normaliseName(TEAM_NAME) ||
                !Number.isFinite(savedAt.getTime()) ||
                Date.now() - savedAt.getTime() > SAVED_ROSTER_MAX_AGE_MS
            ) {
                return;
            }

            events = saved.bookings
                .map(normaliseBooking)
                .filter(isValidBooking);

            displayingSavedRoster = true;
            savedRosterTime = savedAt;

            setSavedRosterNotice(
                "Showing the roster saved on this device at " +
                formatSavedRosterTime(savedAt) +
                " · updating… Booking opens once it's up to date."
            );
        }

        /* ----- Loading card (feature "loadingMessages") ----- */
        function showLoadingMessage(index) {
            const [text, source] =
                LOADING_MESSAGES[index % LOADING_MESSAGES.length];

            const quote = document.getElementById("loadingCardText");
            quote.textContent = text;

            // Restart the fade-in for each new message.
            quote.style.animation = "none";
            void quote.offsetWidth;
            quote.style.animation = "";

            const caption = document.getElementById("loadingCardSource");
            caption.textContent = source ? "— " + source : "";
            caption.hidden = !source;
        }

        function startLoadingCard() {
            if (LOADING_MESSAGES.length === 0) return;

            let index = Math.floor(Math.random() * LOADING_MESSAGES.length);
            showLoadingMessage(index);

            document.getElementById("loadingCard").hidden = false;

            loadingCardTimer = setInterval(() => {
                index++;
                showLoadingMessage(index);
            }, 6000);
        }

        function stopLoadingCard() {
            clearInterval(loadingCardTimer);
            loadingCardTimer = null;
            document.getElementById("loadingCard").hidden = true;
        }

        function readStoredValue(key) {
            try {
                return localStorage.getItem(key) || "";
            } catch (error) {
                console.warn("Local storage is unavailable:", error);
                return "";
            }
        }

        function saveStoredValue(key, value) {
            try {
                localStorage.setItem(key, value);
            } catch (error) {
                console.warn("Unable to save browser preference:", error);
                showToast("Your browser could not remember this setting.");
            }
        }

        function registerEventListeners() {
            nameInput.addEventListener("input", handleNameChange);

            clinicalLevelSelect.addEventListener("change", () => {
                currentClinicalLevel = clinicalLevelSelect.value;
                saveStoredValue(
                    CLINICAL_STORAGE_KEY,
                    currentClinicalLevel
                );
                updateBookingSummary();
            });

            bookingDateInput.addEventListener(
                "change",
                handleShiftSelectionChange
            );

            startTimeSelect.addEventListener("change", () => {
                populateFinishTimes();
                handleShiftSelectionChange();
            });

            finishTimeSelect.addEventListener(
                "change",
                handleShiftSelectionChange
            );

            restrictionSelect.addEventListener(
                "change",
                updateBookingSummary
            );

            bookButton.addEventListener("click", bookSelectedShift);
            refreshButton.addEventListener("click", refreshRoster);
            viewRosterButton.addEventListener("click", openRosterView);

            countryRosterViewButton.addEventListener(
                "click",
                openCountryRosterView
            );

            document.getElementById("editRosterSentUntilButton")
                .addEventListener("click", () => {
                    void openRosterSentUntilEditor(true);
                });

            document.getElementById("resetRosterSentButton")
                .addEventListener("click", resetHardCopyRosterStatus);

            document.getElementById("rosterSentUntilForm")
                .addEventListener("submit", saveRosterSentUntil);

            document.getElementById("closeRosterSentUntilEditorButton")
                .addEventListener("click", closeRosterSentUntilEditor);

                        messagesButton.addEventListener(
                "click",
                openMessagesModal
            );

            document.getElementById("closeMessagesModalButton")
                .addEventListener("click", closeMessagesModal);

            messagesModal.addEventListener("click", event => {
                if (event.target === messagesModal) {
                    closeMessagesModal();
                }
            });

            document.getElementById("messageForm")
                .addEventListener("submit", postMessage);

            refreshMessagesButton.addEventListener(
                "click",
                loadMessages
            );

            messageTextInput.addEventListener(
                "input",
                updateMessageCharacterCount
            );

            document.getElementById("myBookingsButton")
                .addEventListener("click", openBookingsModal);

            document.getElementById("closeModalButton")
                .addEventListener("click", closeBookingsModal);

            bookingsModal.addEventListener("click", event => {
                if (event.target === bookingsModal) {
                    closeBookingsModal();
                }
            });

                       document.addEventListener("keydown", event => {
                const activeModal = bookingsModal.classList.contains("active")
                    ? bookingsModal
                    : messagesModal.classList.contains("active")
                        ? messagesModal
                        : null;

                if (!activeModal) {
                    return;
                }

                if (event.key === "Escape") {
                    if (activeModal === bookingsModal) {
                        closeBookingsModal();
                    } else {
                        closeMessagesModal();
                    }

                    return;
                }

                if (event.key === "Tab") {
                    const focusable = Array.from(
                        activeModal.querySelectorAll(
                            'button:not(:disabled), ' +
                            'input:not(:disabled), ' +
                            'select:not(:disabled), ' +
                            'textarea:not(:disabled), ' +
                            '[tabindex="0"]'
                        )
                    );

                    const first = focusable[0];
                    const last = focusable[focusable.length - 1];

                    if (
                        event.shiftKey &&
                        document.activeElement === first
                    ) {
                        event.preventDefault();
                        last?.focus();
                    } else if (
                        !event.shiftKey &&
                        document.activeElement === last
                    ) {
                        event.preventDefault();
                        first?.focus();
                    }
                }
            });
            timelineTab.addEventListener(
                "click",
                () => switchView("timeline")
            );

            listTab.addEventListener(
                "click",
                () => switchView("list")
            );

            document.getElementById("expandAllButton")
                .addEventListener("click", () => toggleAllDays(true));

            document.getElementById("collapseAllButton")
                .addEventListener("click", () => toggleAllDays(false));

            searchInput.addEventListener("input", renderBookingTable);
        }

        function handleShiftSelectionChange() {
            updateBookingSummary();
        }

        function handleNameChange() {
            currentUser = nameInput.value.trim();
            saveStoredValue(USER_STORAGE_KEY, currentUser);

            updateBookingSummary();
            renderBookingTable();

            if (bookingsModal.classList.contains("active")) {
                renderMyBookings();
            }
        }

        /*
         * Requests to the team's Apps Script.
         *
         * Ordinary requests use the existing JSONP (GET) transport.
         * Requests carrying a secret - the roster manager password or a
         * note's private deletion key - are sent as a POST body instead,
         * so the secret never appears in a web address (browser history,
         * proxy and Google request logs). The Apps Script's doPost reads
         * the same JSON payload.
         *
         * The backend must independently enforce:
         * - Accepted clinical levels, including REC.
         * - Optional flexibility: N, A, B or C.
         * - Authentication and manager-password validation.
         * - Team isolation, overlaps and maximum crew capacity.
         */
        function requestCarriesSecret(payload) {
            return (
                Object.prototype.hasOwnProperty.call(payload, "managerPassword") ||
                Object.prototype.hasOwnProperty.call(payload, "deleteToken")
            );
        }

        async function postRosterApi(requestData, timeoutMs = 60000) {
            const controller = new AbortController();
            const timer = setTimeout(() => controller.abort(), timeoutMs);

            let data;

            try {
                // text/plain keeps this a "simple" request: no CORS
                // preflight, which Apps Script cannot answer.
                const response = await fetch(APPS_SCRIPT_URL, {
                    method: "POST",
                    headers: { "Content-Type": "text/plain;charset=utf-8" },
                    body: JSON.stringify(requestData),
                    redirect: "follow",
                    credentials: "omit",
                    signal: controller.signal
                });

                if (!response.ok) {
                    throw new Error(
                        "Apps Script returned HTTP " + response.status + "."
                    );
                }

                data = await response.json();
            } catch (error) {
                if (error.name === "AbortError") {
                    throw new Error(
                        "The roster request timed out. " +
                        "Please refresh and check the roster before retrying."
                    );
                }

                if (error instanceof TypeError || error instanceof SyntaxError) {
                    throw new Error(
                        "Failed to load from Apps Script. " +
                        "Check the deployment URL and connection."
                    );
                }

                throw error;
            } finally {
                clearTimeout(timer);
            }

            if (!data || typeof data !== "object") {
                throw new Error("Apps Script returned an invalid response.");
            }

            if (data.success === false || data.error) {
                const rejection = new Error(
                    data.error || "The roster request was rejected."
                );

                // The server answered, so this is a definite rejection
                // rather than a lost or timed-out request.
                rejection.serverRejected = true;
                throw rejection;
            }

            return data;
        }

        function callRosterApi(action, payload = {}, options = {}) {
            const timeoutMs = options.timeoutMs || 60000;

            if (ROSTER_BACKEND) {
                return ROSTER_BACKEND.call(action, payload, timeoutMs);
            }

            const requestData = {
                ...payload,
                action,
                team: TEAM_NAME
            };

            if (requestCarriesSecret(payload)) {
                return postRosterApi(requestData, timeoutMs);
            }

            return new Promise((resolve, reject) => {

                const callbackName =
                    "jsonpCallback_" +
                    Date.now() +
                    "_" +
                    Math.random().toString(36).slice(2);

                const script = document.createElement("script");

                let settled = false;
                let timer;

                function cleanup() {
                    clearTimeout(timer);
                    script.remove();
                    delete window[callbackName];
                }

                function finish(error, data) {
                    if (settled) return;

                    settled = true;
                    cleanup();

                    if (error) {
                        reject(error);
                    } else {
                        resolve(data);
                    }
                }

                window[callbackName] = data => {
                    if (!data || typeof data !== "object") {
                        finish(
                            new Error("Apps Script returned an invalid response.")
                        );
                        return;
                    }

                    if (data.success === false || data.error) {
                        const rejection = new Error(
                            data.error || "The roster request was rejected."
                        );

                        // The server answered, so this is a definite rejection
                        // rather than a lost or timed-out request.
                        rejection.serverRejected = true;

                        finish(rejection);
                        return;
                    }

                    finish(null, data);
                };

                script.async = true;

                script.src =
                    APPS_SCRIPT_URL +
                    "?callback=" + encodeURIComponent(callbackName) +
                    "&payload=" +
                    encodeURIComponent(JSON.stringify(requestData));

                script.onerror = () => {
                    finish(
                        new Error(
                            "Failed to load from Apps Script. " +
                            "Check the deployment URL and connection."
                        )
                    );
                };

                timer = setTimeout(() => {
                    finish(
                        new Error(
                            "The roster request timed out. " +
                            "Please refresh and check the roster before retrying."
                        )
                    );
                }, timeoutMs);

                document.body.appendChild(script);
            });
        }

        function normaliseBooking(booking) {
            const level = String(booking.clinicalLevel || "")
                .trim()
                .toUpperCase();

            const restriction = String(booking.restriction || "")
                .trim()
                .toUpperCase();

            return {
                id: String(booking.id || ""),
                team: String(booking.team || TEAM_NAME),
                user: String(booking.user || "").trim(),
                restriction: restriction || "N",
                clinicalLevel: CLINICAL_LEVELS.includes(level)
                    ? level
                    : "",
                start: String(booking.start || ""),
                end: String(booking.end || ""),
                createdAt: String(booking.createdAt || "")
            };
        }

        function isValidBooking(booking) {
            const start = new Date(booking.start);
            const end = new Date(booking.end);

            return Boolean(
                booking.id &&
                booking.user &&
                booking.team === TEAM_NAME &&
                Number.isFinite(start.getTime()) &&
                Number.isFinite(end.getTime()) &&
                end > start
            );
        }

        function flexibilityLabel(booking) {
            const code = String(booking.restriction || "")
                .trim()
                .toUpperCase() || "N";

            return FLEXIBILITY_CODES.includes(code)
                ? code
                : `Legacy: ${code}`;
        }

        /*
         * Shared calculation for timeline, lists, CSV and print window.
         * REC is removed before calculating the operational restriction.
         */
        function getOperationalStatus(bookings, rules) {
            // "rules" is retained for compatibility with existing calls.
            const allowedLevels = ["PARA", "AO", "AR", "AA", "REC"];

            const crew = bookings.map(booking => ({
                clinicalLevel: String(booking.clinicalLevel || "")
                    .trim()
                    .toUpperCase()
            }));

            const hasUnknownLevel = crew.some(member =>
                !allowedLevels.includes(member.clinicalLevel)
            );

            if (hasUnknownLevel) {
                return {
                    code: "Review",
                    review: true,
                    reason:
                        "At least one booking has no recognised clinical level. " +
                        "Confirm the clinical information before assigning a code."
                };
            }

            const operationalCrew = crew.filter(member =>
                member.clinicalLevel !== "REC"
            );

            if (operationalCrew.length === 0) {
                return {
                    code: "NC",
                    review: false,
                    reason: crew.length
                        ? "Only recruits are booked. Recruits are observers."
                        : "No crew assigned."
                };
            }

            const aoCount = operationalCrew.filter(member =>
                member.clinicalLevel === "AO" ||
                member.clinicalLevel === "PARA"
            ).length;

            const arCount = operationalCrew.filter(member =>
                member.clinicalLevel === "AR"
            ).length;

            const aaCount = operationalCrew.filter(member =>
                member.clinicalLevel === "AA"
            ).length;

            /*
             * AO/PARA alone, or with REC only: D.
             *
             * AO/PARA with another non-recruit:
             * use the first alphabetical flexibility code among
             * non-recruit crew only: A, B, C, then N.
             *
             * Blank flexibility is treated as N.
             * Recruit flexibility never affects the operational code.
             */
            if (aoCount > 0) {
                if (operationalCrew.length === 1) {
                    return {
                        code: "D",
                        review: false,
                        reason:
                            "One operational crew member. Recruits are observers " +
                            "and do not remove the single-crew restriction."
                    };
                }

                const flexibilityCodes = bookings
                    .filter(booking =>
                        String(booking.clinicalLevel || "")
                            .trim()
                            .toUpperCase() !== "REC"
                    )
                    .map(booking =>
                        String(booking.restriction || "")
                            .trim()
                            .toUpperCase() || "N"
                    );

                const hasUnknownFlexibility = flexibilityCodes.some(code =>
                    !["N", "A", "B", "C", "Z"].includes(code)
                );

                if (hasUnknownFlexibility) {
                    return {
                        code: "Review",
                        review: true,
                        reason:
                            "AO/PARA is present with another non-recruit, " +
                            "but a non-recruit booking has an unrecognised " +
                            "flexibility code. Confirm the flexibility information."
                    };
                }

                const selectedCode = flexibilityCodes.sort()[0];

                return {
                    code: selectedCode,
                    review: false,
                    reason:
                        "AO/PARA is present with another non-recruit. " +
                        "Operational code follows the first alphabetical " +
                        "non-recruit flexibility code (A, B, C, N). " +
                        "Selected: " + selectedCode + ". Recruits are excluded."
                };
            }

            // Two AR, or an AR working with an AA.
            if (arCount >= 2 || (arCount >= 1 && aaCount >= 1)) {
                return {
                    code: "E",
                    review: false,
                    reason:
                        "The operational crew contains two or more AR, " +
                        "or an AR with an AA. Recruits are excluded."
                };
            }

            // AA-only operational crew.
            if (aaCount >= 1 && arCount === 0) {
                return {
                    code: "Z",
                    review: false,
                    reason:
                        "The operational crew consists of AA crew members only. " +
                        "Recruits are excluded."
                };
            }

            // One AR, with or without recruits.
            if (arCount === 1 && aaCount === 0) {
                const arBooking = bookings.find(booking =>
                    String(booking.clinicalLevel || "")
                        .trim()
                        .toUpperCase() === "AR"
                );

                const arFlexibility = String(
                    (arBooking && arBooking.restriction) || ""
                ).trim().toUpperCase();

                if (arFlexibility === "Z") {
                    return {
                        code: "Z",
                        review: false,
                        reason:
                            "One AR is available and chose Z flexibility. " +
                            "Recruits are observers."
                    };
                }

                return {
                    code: "D",
                    review: false,
                    reason:
                        "One AR is available. Recruits are observers " +
                        "and do not remove the single-crew restriction."
                };
            }

            return {
                code: "Review",
                review: true,
                reason: "The operational crew combination requires review."
            };
        }

        /*
         * Apply the combined bookings and hard-copy status response.
         * Also used directly after successful booking/cancellation saves.
         */
        function applyRosterSnapshot(data) {
            try {
                if (
                    !data ||
                    data.success !== true ||
                    !Array.isArray(data.bookings) ||
                    normaliseName(data.team) !== normaliseName(TEAM_NAME)
                ) {
                    throw new Error(
                        "The roster did not return a valid team bookings list."
                    );
                }

                const nextEvents = data.bookings
                    .map(normaliseBooking)
                    .filter(isValidBooking);

                applyRosterSubmissionResult(data);

                events = nextEvents;
                hasLoadedBookings = true;

                displayingSavedRoster = false;
                setSavedRosterNotice("");
                saveRosterCopy(data);

                renderAll();

                return data;
            } catch (error) {
                hasLoadedBookings = false;
                invalidateRosterSubmissionStatus();
                renderAll();
                throw error;
            }
        }

        async function loadBookingsAfterSave() {
            try {
                const data = await callRosterApi("getBookings");

                return applyRosterSnapshot(data);
            } catch (error) {
                hasLoadedBookings = false;
                invalidateRosterSubmissionStatus();
                renderAll();
                throw error;
            }
        }

        async function loadRosterSubmissionStatus() {
            submissionStatusLoaded = false;
            updateRosterManagerControls();

            try {
                const result = await callRosterApi("getRosterSubmission");

                applyRosterSubmissionResult(result);

                return result;
            } catch (error) {
                invalidateRosterSubmissionStatus();
                throw error;
            }
        }

        function applyRosterSubmissionResult(result) {
            if (
                !result ||
                result.success !== true ||
                !Object.prototype.hasOwnProperty.call(
                    result,
                    "rosterSubmission"
                )
            ) {
                throw new Error(
                    "Apps Script did not return a valid hard-copy status."
                );
            }

            const submission = result.rosterSubmission;

            if (submission !== null) {
                const sentUntil = new Date(submission?.sentUntil);

                if (
                    !submission?.sentUntil ||
                    !Number.isFinite(sentUntil.getTime())
                ) {
                    throw new Error(
                        "The saved hard-copy sent cut-off is invalid."
                    );
                }

                if (
                    submission.team &&
                    normaliseName(submission.team) !== normaliseName(TEAM_NAME)
                ) {
                    throw new Error(
                        "The returned hard-copy status belongs to another team."
                    );
                }
            }

            rosterSentUntil = submission
                ? new Date(submission.sentUntil)
                : null;

            submissionStatusLoaded = true;
            lastCentralRosteringWarningKey = "";

            const status = document.getElementById(
                "rosterSubmissionStatus"
            );

            const statusBox = status.closest(".roster-submission-manager");

            if (TEAM_FEATURES.has("sectionLayout")) {
                // Short form: the save message already says when
                // Country Rostering must be told.
                status.textContent = rosterSentUntil
                    ? "Roster sent up until " +
                      formatRosterSentUntilDateTime(rosterSentUntil)
                    : "";
                statusBox.hidden = !rosterSentUntil;
            } else if (!rosterSentUntil) {
                status.textContent =
                    `No hard-copy roster cut-off is currently marked as sent for ${TEAM_NAME}.`;
            } else {
                status.textContent =
                    `ROSTER SENT for ${TEAM_NAME} up until ` +
                    `${formatRosterSentUntilDateTime(rosterSentUntil)}. ` +
                    "Changes affecting shifts before this cut-off require " +
                    "notification to Country Rostering.";
            }

            updateBookingSummary();
            updateRosterManagerControls();
        }

        function invalidateRosterSubmissionStatus() {
            rosterSentUntil = null;
            submissionStatusLoaded = false;
            lastCentralRosteringWarningKey = "";

            document.getElementById("rosterSubmissionStatus")
                .closest(".roster-submission-manager").hidden = false;

            document.getElementById("rosterSubmissionStatus").textContent =
                "Unable to verify hard-copy status. " +
                "Refresh the roster before changing bookings or retrying " +
                "a manager update.";

            updateBookingSummary();
            updateRosterManagerControls();
        }

        function updateRosterManagerControls() {
            const hasSavedCutOff =
                submissionStatusLoaded && Boolean(rosterSentUntil);

            // Signed-in rosters can also set a cut-off when there is none
            // (for example a roster sent to Country Rostering another way).
            document.getElementById("editRosterSentUntilButton").disabled =
                isLoading || (!hasSavedCutOff && !ROSTER_BACKEND);

            document.getElementById("resetRosterSentButton").disabled =
                isLoading || !hasSavedCutOff;

            document.querySelectorAll("[data-roster-manager-control]")
                .forEach(control => {
                    control.disabled = isLoading;
                });
        }

        async function refreshRoster() {
            if (isLoading) return;

            setLoading(true);
            setConnectionStatus(
                "Refreshing roster and hard-copy status…",
                ""
            );

            try {
                // One request loads both bookings and submission status.
                await loadBookingsAfterSave();

                showLoadedConnectionStatus();

                void checkForNewMessages();
            } catch (error) {
                console.error("Roster refresh failed:", error);
                setConnectionStatus(error.message, "error");
                showToast(error.message);

                if (displayingSavedRoster) {
                    setSavedRosterNotice(
                        "Couldn't update. Showing the roster saved on this device at " +
                        formatSavedRosterTime(savedRosterTime) +
                        ". Booking is paused until it updates: tap Refresh roster to try again."
                    );
                }
            } finally {
                setLoading(false);
            }
        }

        function showLoadedConnectionStatus() {
            const now = new Date();

            const activeBookings = events.filter(event =>
                new Date(event.end) > now
            );

            setConnectionStatus(
                `${activeBookings.length} active bookings loaded for ${TEAM_NAME}.`,
                "connected"
            );
        }

        function shiftNeedsCentralRosteringNotice(start, end) {
            if (
                !submissionStatusLoaded ||
                !rosterSentUntil ||
                !Number.isFinite(rosterSentUntil.getTime())
            ) {
                return false;
            }

            const shiftStart = new Date(start);
            const shiftEnd = new Date(end);

            if (
                !Number.isFinite(shiftStart.getTime()) ||
                !Number.isFinite(shiftEnd.getTime()) ||
                shiftEnd <= shiftStart
            ) {
                return false;
            }

            /*
             * The submitted period is ongoing from the past up to rosterSentUntil.
             *
             * A shift beginning exactly at the cut-off is NOT part of the
             * hard-copy roster already sent.
             */
            return shiftStart < rosterSentUntil;
        }

        function selectedShiftNeedsCentralRosteringNotice() {
            const selection = readShiftSelection();

            return Boolean(
                selection.complete &&
                selection.valid &&
                shiftNeedsCentralRosteringNotice(
                    selection.startDate,
                    selection.endDate
                )
            );
        }

        function cancellationNeedsCentralRosteringNotice(event) {
            return shiftNeedsCentralRosteringNotice(
                event.start,
                event.end
            );
        }

        function formatRosterSentUntilDateTime(dateValue) {
            return new Date(dateValue).toLocaleString("en-AU", {
                weekday: "short",
                day: "numeric",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                hour12: false
            });
        }

        async function openRosterSentUntilEditor(editing) {
            if (isLoading) return;

            setLoading(true);

            let editorOpened = false;

            try {
                await loadRosterSubmissionStatus();

                // Signed-in rosters with no cut-off: set a new one.
                if (editing && !rosterSentUntil && ROSTER_BACKEND) {
                    editing = false;
                }

                if (editing && !rosterSentUntil) {
                    throw new Error(
                        "There is no hard-copy sent cut-off to edit."
                    );
                }

                const editor = document.getElementById(
                    "rosterSentUntilEditor"
                );

                const dateInput = document.getElementById(
                    "rosterSentUntilDateInput"
                );

                const hourSelect = document.getElementById(
                    "rosterSentUntilHourSelect"
                );

                editor.dataset.mode = editing ? "edit" : "new";

                document.getElementById(
                    "rosterSentUntilEditorTitle"
                ).textContent = editing
                    ? `Edit ${TEAM_NAME}'s hard-copy sent cut-off`
                    : `Set ${TEAM_NAME}'s hard-copy sent cut-off`;

                document.getElementById(
                    "saveRosterSentUntilButton"
                ).textContent = editing
                    ? "Save sent cut-off"
                    : "Mark roster as sent up until this time";

                if (editing && rosterSentUntil) {
                    dateInput.value = formatDateKey(rosterSentUntil);
                    hourSelect.value = String(
                        rosterSentUntil.getHours()
                    ).padStart(2, "0");
                } else {
                    dateInput.value = "";
                    hourSelect.value = "";
                }

                document.getElementById(
                    "rosterSentUntilTimezoneHelp"
                ).textContent =
                    "Dates and times are Adelaide time, whatever time zone your phone is set to.";

                editor.hidden = false;
                editorOpened = true;
            } catch (error) {
                console.error("Unable to open sent cut-off editor:", error);

                window.alert(
                    error.message ||
                    "Unable to load the hard-copy status."
                );
            } finally {
                setLoading(false);
            }

            if (editorOpened) {
                const editor = document.getElementById(
                    "rosterSentUntilEditor"
                );

                editor.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });

                document.getElementById("rosterSentUntilDateInput")
                    .focus({ preventScroll: true });
            }
        }

        function closeRosterSentUntilEditor() {
            if (isLoading) return;

            clearRosterSentUntilEditor();
            document.getElementById("editRosterSentUntilButton").focus();
        }

        function clearRosterSentUntilEditor() {
            const editor = document.getElementById(
                "rosterSentUntilEditor"
            );

            editor.hidden = true;
            delete editor.dataset.mode;

            document.getElementById(
                "rosterSentUntilDateInput"
            ).value = "";

            document.getElementById(
                "rosterSentUntilHourSelect"
            ).value = "";
        }

        function readRosterSentUntilInput() {
            const dateValue = document.getElementById(
                "rosterSentUntilDateInput"
            ).value;

            const hourValue = document.getElementById(
                "rosterSentUntilHourSelect"
            ).value;

            if (!dateValue) {
                throw new Error(
                    "Please select the date the roster has been sent up until."
                );
            }

            if (hourValue === "") {
                throw new Error(
                    "Please select the hour the roster has been sent up until."
                );
            }

            const date = parseDateKey(dateValue);
            const hour = Number(hourValue);

            if (
                !date ||
                !Number.isInteger(hour) ||
                hour < 0 ||
                hour >= HOURS_PER_DAY
            ) {
                throw new Error(
                    "The hard-copy sent cut-off date or hour is invalid."
                );
            }

            date.setHours(hour, 0, 0, 0);

            /*
             * Detect a non-existent local hour during daylight-saving changes.
             */
            if (
                formatDateKey(date) !== dateValue ||
                date.getHours() !== hour
            ) {
                throw new Error(
                    "That hour does not exist in your device timezone because of a daylight-saving change."
                );
            }

            return date;
        }

        async function saveRosterSentUntil(event) {
            event.preventDefault();

            if (isLoading) return;

            const form = document.getElementById(
                "rosterSentUntilForm"
            );

            if (!form.reportValidity()) return;

            const editing =
                document.getElementById("rosterSentUntilEditor")
                    .dataset.mode === "edit";

            let sentUntil;

            try {
                sentUntil = readRosterSentUntilInput();
            } catch (error) {
                window.alert(error.message);
                return;
            }

            setLoading(true);

            let updateAttempted = false;
            let updateConfirmed = false;

            try {
                await loadRosterSubmissionStatus();

                if (editing && !rosterSentUntil) {
                    throw new Error(
                        "The hard-copy sent status has been reset. " +
                        "Close this editor and use Mark as sent in the Country Rostering PDF view."
                    );
                }

                if (rosterSentUntil && sentUntil < rosterSentUntil) {
                    throw new Error(
                        "The sent cut-off cannot be moved backwards. " +
                        "Use Reset sent status first if a genuine correction is required."
                    );
                }

                let message =
                    (editing
                        ? "Update the hard-copy roster sent cut-off"
                        : "Mark the hard-copy roster as sent") +
                    ` for ${TEAM_NAME}?\n\n` +
                    "Sent up until: " +
                    formatRosterSentUntilDateTime(sentUntil) +
                    "\n\n";

                if (!editing && rosterSentUntil) {
                    message +=
                        "Current sent cut-off:\n" +
                        formatRosterSentUntilDateTime(rosterSentUntil) +
                        "\n\n";
                }

                message +=
                    "Bookings and cancellations will still be allowed. " +
                    "Changes affecting shifts before the cut-off require " +
                    "notification to Country Rostering.";

                if (!window.confirm(message)) return;

                const managerPassword = askManagerPassword(
                    "Enter the roster manager password:"
                );

                if (!managerPassword) return;

                updateAttempted = true;

                const result = await callRosterApi(
                    editing
                        ? "editRosterSubmission"
                        : "markRosterSent",
                    {
                        managerPassword,
                        sentUntil: sentUntil.toISOString()
                    }
                );

                if (result.success !== true) {
                    throw new Error(
                        "Apps Script did not confirm the hard-copy update."
                    );
                }

                updateConfirmed = true;

                applyRosterSubmissionResult(result);
                clearRosterSentUntilEditor();

                showToast(
                    editing
                        ? "Hard-copy sent cut-off updated."
                        : "Hard copy marked as sent up until the selected time."
                );

                if (hasLoadedBookings) {
                    showLoadedConnectionStatus();
                }
            } catch (error) {
                console.error("Hard-copy sent cut-off update failed:", error);

                let message = error.message ||
                    "Unable to update the hard-copy sent cut-off.";

                // A definite rejection (e.g. wrong password) saved nothing,
                // so the current status is still valid.
                if (updateAttempted && !error.serverRejected) {
                    invalidateRosterSubmissionStatus();

                    message += updateConfirmed
                        ? "\n\nThe server confirmed the save, but the returned " +
                          "status could not be read. Refresh the roster before " +
                          "making further changes."
                        : "\n\nIf the request timed out or the connection failed, " +
                          "the server may still have saved it. Refresh the roster " +
                          "and check the hard-copy status before retrying.";

                    setConnectionStatus(message, "error");
                }

                window.alert(message);
            } finally {
                setLoading(false);
            }
        }

        /*
         * The Country Rostering PDF window saves the hard-copy cut-off itself,
         * because on phones and tablets it opens as a separate tab and this
         * page is paused in the background. It then tells this page, either
         * directly or (if this page was paused) through a storage event that
         * arrives when the page is next shown.
         */
        const COUNTRY_ROSTER_SENT_STORAGE_KEY =
            "dsyRosterSentUpdate:" + normaliseName(TEAM_NAME);

        function applyCountryRosterSentResult(result) {
            try {
                applyRosterSubmissionResult(result);

                if (rosterSentUntil) {
                    showToast(
                        "Hard copy marked as sent up until " +
                        formatRosterSentUntilDateTime(rosterSentUntil) + "."
                    );
                }

                if (hasLoadedBookings && !isLoading) {
                    showLoadedConnectionStatus();
                }
            } catch (error) {
                console.error("Unable to apply the new hard-copy status:", error);
                invalidateRosterSubmissionStatus();
            }
        }

        window.applyCountryRosterSentResult = applyCountryRosterSentResult;

        window.addEventListener("storage", event => {
            if (event.key !== COUNTRY_ROSTER_SENT_STORAGE_KEY || !event.newValue) {
                return;
            }

            try {
                applyCountryRosterSentResult(
                    JSON.parse(event.newValue).result
                );
            } catch (error) {
                console.error("Unable to read the hard-copy update:", error);
            }
        });

        async function resetHardCopyRosterStatus() {
            if (isLoading) return;

            setLoading(true);

            let resetAttempted = false;
            let resetConfirmed = false;

            try {
                await loadRosterSubmissionStatus();

                if (!rosterSentUntil) {
                    showToast(
                        "There is no hard-copy sent cut-off to reset."
                    );
                    return;
                }

                const confirmed = window.confirm(
                    `Reset the hard-copy sent status for ${TEAM_NAME}?\n\n` +
                    "Current sent cut-off:\n" +
                    formatRosterSentUntilDateTime(rosterSentUntil) +
                    "\n\nThis removes the Central Rostering notification warning " +
                    "for this team only. It does not cancel bookings or affect " +
                    "other teams.\n\n" +
                    "Only reset this if the hard-copy submission status should " +
                    "no longer apply."
                );

                if (!confirmed) return;

                const managerPassword = askManagerPassword(
                    "Enter the roster manager password to reset the status:"
                );

                if (!managerPassword) return;

                resetAttempted = true;

                const result = await callRosterApi("resetRosterSent", {
                    managerPassword
                });

                if (result.success !== true) {
                    throw new Error(
                        "Apps Script did not confirm the reset."
                    );
                }

                resetConfirmed = true;

                applyRosterSubmissionResult(result);
                clearRosterSentUntilEditor();

                showToast(`Hard-copy sent status reset for ${TEAM_NAME}.`);

                if (hasLoadedBookings) {
                    showLoadedConnectionStatus();
                }
            } catch (error) {
                console.error("Hard-copy status reset failed:", error);

                let message = error.message ||
                    "Unable to reset the hard-copy status.";

                // A definite rejection (e.g. wrong password) saved nothing,
                // so the current status is still valid.
                if (resetAttempted && !error.serverRejected) {
                    invalidateRosterSubmissionStatus();

                    message += resetConfirmed
                        ? "\n\nThe server confirmed the reset, but the returned " +
                          "status could not be read. Refresh the roster."
                        : "\n\nIf the request timed out or the connection failed, " +
                          "the reset may still have completed. Refresh the roster " +
                          "and check the status before retrying.";

                    setConnectionStatus(message, "error");
                }

                window.alert(message);
            } finally {
                setLoading(false);
            }
        }

        function populateStartTimes() {
            startTimeSelect.innerHTML =
                '<option value="">Select start time</option>';

            for (let hour = 0; hour < HOURS_PER_DAY; hour++) {
                const option = document.createElement("option");
                option.value = String(hour);
                option.textContent = formatHour(hour);
                startTimeSelect.appendChild(option);
            }
        }

        function populateRosterSentUntilHours() {
            const select = document.getElementById(
                "rosterSentUntilHourSelect"
            );

            select.innerHTML = '<option value="">Select hour</option>';

            for (let hour = 0; hour < HOURS_PER_DAY; hour++) {
                const option = document.createElement("option");

                option.value = String(hour).padStart(2, "0");
                option.textContent = formatHour(hour);

                select.appendChild(option);
            }
        }

        function populateFinishTimes() {
            finishTimeSelect.innerHTML = "";

            if (startTimeSelect.value === "") {
                finishTimeSelect.disabled = true;
                finishTimeSelect.innerHTML =
                    '<option value="">Select a start time first</option>';
                return;
            }

            finishTimeSelect.disabled = isLoading;

            const placeholder = document.createElement("option");
            placeholder.value = "";
            placeholder.textContent = "Select finish time";
            finishTimeSelect.appendChild(placeholder);

            const startHour = Number(startTimeSelect.value);

            for (
                let duration = 1;
                duration <= MAX_SHIFT_HOURS;
                duration++
            ) {
                const absoluteFinish = startHour + duration;
                const finishHour = absoluteFinish % HOURS_PER_DAY;
                const dayOffset =
                    Math.floor(absoluteFinish / HOURS_PER_DAY);

                const option = document.createElement("option");

                option.value = String(duration);

                option.textContent =
                    `${formatHour(finishHour)}` +
                    `${dayOffset > 0 ? " — next day" : ""}` +
                    ` (${duration} ${duration === 1 ? "hour" : "hours"})`;

                finishTimeSelect.appendChild(option);
            }
        }

        function readShiftSelection() {
            const dateValue = bookingDateInput.value;
            const startValue = startTimeSelect.value;
            const durationValue = finishTimeSelect.value;

            if (
                !dateValue ||
                startValue === "" ||
                durationValue === ""
            ) {
                return { complete: false, valid: false };
            }

            const startDate = parseDateKey(dateValue);
            const startHour = Number(startValue);
            const duration = Number(durationValue);

            if (
                !startDate ||
                !Number.isInteger(startHour) ||
                startHour < 0 ||
                startHour >= HOURS_PER_DAY
            ) {
                return {
                    complete: true,
                    valid: false,
                    message: "Please select a valid start date and time."
                };
            }

            if (
                !Number.isInteger(duration) ||
                duration < 1 ||
                duration > MAX_SHIFT_HOURS
            ) {
                return {
                    complete: true,
                    valid: false,
                    message: "The shift must be between 1 and 24 hours."
                };
            }

            startDate.setHours(startHour, 0, 0, 0);

            // Existing browser-local, wall-clock calculation retained.
            const endDate = addHours(startDate, duration);

            if (startDate < startOfCurrentHour(new Date())) {
                return {
                    complete: true,
                    valid: false,
                    message: "The shift cannot start in the past."
                };
            }

            if (endDate <= startDate) {
                return {
                    complete: true,
                    valid: false,
                    message: "The finish time must be later than the start time."
                };
            }

            return {
                complete: true,
                valid: true,
                startDate,
                endDate,
                duration,
                isOvernight:
                    formatDateKey(startDate) !== formatDateKey(endDate)
            };
        }

        function updateBookingSummary() {
            bookingSummary.className = "booking-summary";
            bookButton.disabled = true;

            const selection = readShiftSelection();

            if (!selection.complete) {
                bookingSummary.textContent = "";
                return;
            }

            if (!selection.valid) {
                bookingSummary.classList.add("invalid");
                bookingSummary.textContent = selection.message;
                return;
            }

            const description =
                `${formatDateTime(selection.startDate)} to ` +
                formatDateTime(selection.endDate);

            if (isLoading) {
                bookingSummary.classList.add("warning");
                bookingSummary.textContent =
                    "Please wait while the roster is updating.";
                return;
            }

            if (!hasLoadedBookings || !submissionStatusLoaded) {
                bookingSummary.classList.add("warning");
                bookingSummary.textContent =
                    "Refresh the roster successfully before confirming a shift.";
                return;
            }

            if (!currentUser) {
                bookingSummary.classList.add("warning");
                bookingSummary.textContent =
                    `${description}. Enter your name in the header before confirming.`;
                return;
            }

            if (!CLINICAL_LEVELS.includes(currentClinicalLevel)) {
                bookingSummary.classList.add("warning");
                bookingSummary.textContent =
                    `${description}. Select your clinical level beside your name.`;
                return;
            }

            const availability = checkShiftAvailability(selection);

            if (!availability.available) {
                bookingSummary.classList.add("invalid");
                bookingSummary.textContent =
                    `${description}. ${availability.message}`;
                return;
            }

            bookingSummary.classList.add("valid");

            bookingSummary.textContent =
                `Vacancy available for ${currentUser} (${currentClinicalLevel}): ` +
                `${description} (${selection.duration} ` +
                `${selection.duration === 1 ? "hour" : "hours"}). ` +
                `Flexibility: ${getSelectedFlexibilityRestriction()}.` +
                (selection.isOvernight
                    ? " This is an overnight shift."
                    : "") +
                (currentClinicalLevel === "REC"
                    ? " Recruit bookings are observer places."
                    : "");

            bookButton.disabled = false;
        }

        function checkShiftAvailability(selection) {
            let hourStart = new Date(selection.startDate);

            const bookingAsRecruit =
                String(currentClinicalLevel || "").trim().toUpperCase() === "REC";

            while (hourStart < selection.endDate) {
                const bookings = getBookingsForHour(hourStart);

                const alreadyBooked = currentUser && bookings.some(event =>
                    normaliseName(event.user) === normaliseName(currentUser)
                );

                if (alreadyBooked) {
                    return {
                        available: false,
                        message:
                            "You already have a booking during " +
                            `${formatHourPeriod(hourStart)}.`
                    };
                }

                // Every person, including REC, uses one of the three places.
                if (bookings.length >= MAX_CREW) {
                    return {
                        available: false,
                        message:
                            `${formatHourPeriod(hourStart)} already has ` +
                            `${MAX_CREW} people booked. There are no places available.`
                    };
                }

                const recruitAlreadyBooked = bookings.some(event =>
                    String(event.clinicalLevel || "").trim().toUpperCase() === "REC"
                );

                if (bookingAsRecruit && recruitAlreadyBooked) {
                    return {
                        available: false,
                        message:
                            `The recruit place is already occupied during ` +
                            `${formatHourPeriod(hourStart)}. ` +
                            "Only one recruit can be booked per hourly timeslot."
                    };
                }

                hourStart = addHours(hourStart, 1);
            }

            return { available: true };
        }

        function getSelectedFlexibilityRestriction() {
            const selectedCode = String(restrictionSelect.value || "")
                .trim()
                .toUpperCase();

            // Flexibility is optional. No selection-error popup is needed.
            return FLEXIBILITY_CODES.includes(selectedCode)
                ? selectedCode
                : "N";
        }

        /*
         * Single post-save outcome message for bookings and cancellations.
         *
         * The backend response is the source of truth:
         * - requiresCentralNotification: the shift is before the sent cut-off.
         * - countryRosteringEmailed: the Country Rostering email was sent.
         *
         * The user is only asked to phone when the backend has not
         * confirmed an automatic email.
         */
        function showHardCopyChangeOutcome(action, data, calendarEvent, thankYouLine) {
            const messages = {
                booked: {
                    done: "Your shift was booked successfully.",
                    emailed: "Shift booked. Country Rostering has been notified by email.",
                    phone: "Your shift was booked."
                },
                cancelled: {
                    done: "Shift cancelled. If it's in your calendar, delete it there too.",
                    emailed: "Shift cancelled. Country Rostering has been notified by email.",
                    phone: "Shift cancelled."
                },
                changed: {
                    done: "Shift changed. If it's in your calendar, update it there too.",
                    emailed: "Shift changed. Country Rostering has been notified by email.",
                    phone: "Shift changed."
                }
            }[action] || {};

            // After a booking, offer the shift as a calendar file.
            const calendarAction = calendarEvent
                ? {
                    label: "📅 Add to calendar",
                    onClick: () => downloadShiftCalendarFile(calendarEvent)
                }
                : undefined;

            if (!data.requiresCentralNotification) {
                showToast(messages.done, calendarAction);
                return;
            }

            if (data.countryRosteringEmailed === true) {
                showToast(messages.emailed, calendarAction);
                return;
            }

            showPhoneCountryRostering(
                thankYouLine ? "Thank you! 🎉" : messages.phone,
                (thankYouLine ? messages.phone + " " + thankYouLine + "\n\n" : "") +
                "This change affects the submitted hard-copy roster. " +
                "Please phone Country Rostering now to advise them of the change."
            );

            if (calendarAction) {
                showToast(messages.phone, calendarAction);
            }
        }

        async function bookSelectedShift() {
            if (isLoading) return;

            const selection = readShiftSelection();

            if (!currentUser) {
                showToast("Please enter your name first.");
                nameInput.focus();
                return;
            }

            if (!CLINICAL_LEVELS.includes(currentClinicalLevel)) {
                showToast("Please select your clinical level beside your name.");
                clinicalLevelSelect.focus();
                return;
            }

            if (!selection.complete || !selection.valid) {
                updateBookingSummary();
                return;
            }

            if (!hasLoadedBookings || !submissionStatusLoaded) {
                showToast("Please refresh the roster before booking.");
                return;
            }

            setLoading(true);
            let saveAttempted = false;
            let saveConfirmed = false;

            try {
                /*
                 * No pre-save roster reload: the backend re-checks overlaps,
                 * capacity and the recruit place under its lock before
                 * writing, and returns the updated roster. The local check
                 * below uses the roster already on screen.
                 */
                const latestSelection = readShiftSelection();

                if (!latestSelection.valid) {
                    throw new Error(
                        latestSelection.message || "Please reselect the shift."
                    );
                }

                const availability =
                    checkShiftAvailability(latestSelection);

                if (!availability.available) {
                    throw new Error(availability.message);
                }

                // The backend determines whether Country Rostering notification
                // is required after the booking has successfully been saved.

                const newEvent = {
                    id: createId(),
                    user: currentUser,
                    restriction: getSelectedFlexibilityRestriction(),
                    clinicalLevel: currentClinicalLevel,
                    start: latestSelection.startDate.toISOString(),
                    end: latestSelection.endDate.toISOString(),
                    createdAt: new Date().toISOString()
                };

                setConnectionStatus("Saving booking…", "");
                saveAttempted = true;

                const data = await callRosterApi("addBooking", newEvent);

                if (!data.success) {
                    throw new Error(
                        "Apps Script did not confirm the booking."
                    );
                }

                saveConfirmed = true;

                // The successful save response includes the updated roster.
                applyRosterSnapshot(data);

                // Clear the date but keep the start and finish times, so the
                // just-booked shift does not show as a clash. The user picks
                // the next date to book the same times again.
                bookingDateInput.value = "";

                // Flexibility remains shift-specific and resets to no restriction.
                restrictionSelect.value = "N";

                // Name and clinical level continue to persist.
                lastCentralRosteringWarningKey = "";

                // One thank-you line per booking. When they must phone
                // Country Rostering it goes in that pop-up instead of the
                // banner, so the banner does not sit behind it.
                const thankYouLine = pickThankYouLine();
                const mustPhone =
                    Boolean(data.requiresCentralNotification) &&
                    data.countryRosteringEmailed !== true;
                showThankYouConfetti(mustPhone ? null : thankYouLine);
                showHardCopyChangeOutcome("booked", data, newEvent, thankYouLine);

                if (TEAM_FEATURES.has("tapToBook")) afterTapBookingSaved();

                // No extra reload: the save response supplied the roster.
                showLoadedConnectionStatus();

            } catch (error) {
                console.error("Booking operation failed:", error);

                let message = error.message;

                if (saveConfirmed) {
                    message =
                        "Your booking was saved, but the roster could not be refreshed. " +
                        "Use Refresh roster; do not submit the booking again.";
                } else if (saveAttempted && !error.serverRejected) {
                    hasLoadedBookings = false;

                    message +=
                        " Refresh and check the booking list before trying again; " +
                        "the server may have received the request.";
                }

                // Genuine backend errors must not be hidden.
                setConnectionStatus(message, "error");
                showToast(message);

                if (error.serverRejected) {
                    // The roster on screen was out of date (for example,
                    // someone else booked first). Reload it so the
                    // timeline shows why.
                    try {
                        await loadBookingsAfterSave();
                    } catch (refreshError) {
                        console.error("Roster reload failed:", refreshError);
                    }
                }
            } finally {
                setLoading(false);
            }
        }

        async function cancelShift(eventId) {
            // Never act on a saved copy: a fresh roster must be loaded.
            if (isLoading || !hasLoadedBookings) return;

            const event = events.find(item => item.id === eventId);
            if (!event) return;

            if (TEAM_FEATURES.has("reliableCancel")) {
                await cancelShiftReliably(event);
                return;
            }

            setLoading(true);

            let cancellationAttempted = false;
            let cancellationConfirmed = false;

            try {
                // The backend decides whether Country Rostering must be
                // notified, so no status fetch is needed before confirming.
                const message =
                    `Cancel ${event.user}'s shift from ` +
                    `${formatDateTime(new Date(event.start))} to ` +
                    `${formatDateTime(new Date(event.end))}?`;

                if (!window.confirm(message)) return;

                cancellationAttempted = true;

                const data = await callRosterApi("cancelBooking", {
                    bookingId: eventId,

                    // Recorded in the Change Log as who cancelled.
                    cancelledBy: currentUser || ""
                });

                if (!data.success) {
                    throw new Error(
                        "Apps Script did not confirm the cancellation."
                    );
                }

                cancellationConfirmed = true;

                // Use the complete updated roster returned by the server.
                applyRosterSnapshot(data);

                showHardCopyChangeOutcome("cancelled", data);

                // No extra reload: the cancellation response supplied the roster.
                showLoadedConnectionStatus();
            } catch (error) {
                console.error("Cancellation failed:", error);

                let message = error.message;

                if (cancellationConfirmed) {
                    message =
                        "The shift was cancelled, but the roster could not be refreshed. " +
                        "Please use Refresh roster.";
                } else if (cancellationAttempted && !error.serverRejected) {
                    hasLoadedBookings = false;

                    message +=
                        " Refresh the roster to check whether cancellation completed.";
                }

                setConnectionStatus(message, "error");
                showToast(message);
            } finally {
                setLoading(false);
            }
        }

        /* ----- Reliable cancellation (feature "reliableCancel") -----
         *
         * - Immediate feedback: the shift shows "Cancelling…" and a
         *   toast appears as soon as the person confirms.
         * - Cancelling is safe to repeat: asking again for a shift that
         *   is already cancelled just answers "already cancelled". So if
         *   a reply is lost or times out, the page asks again (up to
         *   CANCEL_ATTEMPTS times), then checks the roster itself,
         *   before ever telling the person it could not confirm.
         * - Nothing is reported as cancelled until the server (or the
         *   reloaded roster) confirms it, so a failed cancellation can
         *   never leave a hidden gap in cover.
         */
        const CANCEL_ATTEMPTS = 3;
        const CANCEL_ATTEMPT_TIMEOUT_MS = 25000;
        const CANCEL_RETRY_PAUSE_MS = 1500;

        function pause(milliseconds) {
            return new Promise(resolve => setTimeout(resolve, milliseconds));
        }

        function markShiftCancelling(eventId, cancelling) {
            document.querySelectorAll("[data-cancel-id]").forEach(button => {
                if (button.dataset.cancelId !== eventId) return;

                const holder = button.closest("tr, .shift-item") || button;
                holder.classList.toggle("is-cancelling", cancelling);

                if (cancelling) {
                    button.dataset.originalLabel = button.textContent;
                    button.textContent = "Cancelling…";
                } else if (button.dataset.originalLabel) {
                    button.textContent = button.dataset.originalLabel;
                }
            });
        }

        async function cancelShiftReliably(event) {
            const message =
                `Cancel ${event.user}'s shift from ` +
                `${formatDateTime(new Date(event.start))} to ` +
                `${formatDateTime(new Date(event.end))}?`;

            if (!window.confirm(message)) return;

            setLoading(true);
            markShiftCancelling(event.id, true);
            setConnectionStatus("Cancelling the shift…", "");
            showToast("Cancelling the shift…");

            let confirmed = null;   // the server's reply once confirmed
            let rejection = null;   // a definite "no" from the server
            let lastError = null;   // lost replies / timeouts

            for (let attempt = 1; attempt <= CANCEL_ATTEMPTS; attempt++) {
                try {
                    const data = await callRosterApi(
                        "cancelBooking",
                        {
                            bookingId: event.id,

                            // Recorded in the Change Log as who cancelled.
                            cancelledBy: currentUser || ""
                        },
                        { timeoutMs: CANCEL_ATTEMPT_TIMEOUT_MS }
                    );

                    if (data.success === true) {
                        confirmed = data;
                        break;
                    }

                    lastError = new Error("Apps Script did not confirm the cancellation.");
                } catch (error) {
                    if (error.serverRejected) {
                        rejection = error;
                        break;
                    }

                    lastError = error;
                    console.warn(`Cancel attempt ${attempt} not confirmed:`, error);
                }

                if (attempt < CANCEL_ATTEMPTS) {
                    setConnectionStatus("Still cancelling: checking with the roster…", "");
                    await pause(CANCEL_RETRY_PAUSE_MS);
                }
            }

            // Every reply was lost: look at the roster itself.
            let verifiedByRoster = false;

            if (!confirmed && !rejection) {
                try {
                    const data = await callRosterApi(
                        "getBookings",
                        {},
                        { timeoutMs: CANCEL_ATTEMPT_TIMEOUT_MS }
                    );

                    applyRosterSnapshot(data);

                    if (!data.bookings.some(booking => String(booking.id) === event.id)) {
                        verifiedByRoster = true;
                    } else {
                        rejection = new Error(
                            "The shift is still on the roster, so it was not cancelled. Please try again."
                        );
                    }
                } catch (error) {
                    lastError = error;
                }
            }

            try {
                if (confirmed) {
                    applyRosterSnapshot(confirmed);
                    showLoadedConnectionStatus();
                    showToast("Shift cancelled.");
                    showHardCopyChangeOutcome("cancelled", confirmed);
                    return;
                }

                if (verifiedByRoster) {
                    showLoadedConnectionStatus();
                    showToast("Shift cancelled.");

                    // The reply with the hard-copy outcome was lost, so err
                    // on the side of asking them to make sure.
                    if (shiftNeedsCentralRosteringNotice(event.start, event.end)) {
                        showPhoneCountryRostering(
                            "Shift cancelled.",
                            "This shift is inside the hard-copy roster " +
                            "already sent to Country Rostering. The confirmation of whether " +
                            "they were emailed was lost, so please phone Country Rostering " +
                            "to make sure they know."
                        );
                    }
                    return;
                }

                markShiftCancelling(event.id, false);

                if (rejection) {
                    setConnectionStatus(rejection.message, "error");
                    showToast(rejection.message);
                    return;
                }

                // No answer at all, even from the roster check.
                hasLoadedBookings = false;
                renderAll();

                if (lastError) {
                    console.error("Cancellation could not be confirmed:", lastError);
                }

                const uncertain =
                    "Couldn't confirm the cancellation: no reply from the roster. " +
                    "It may still have gone through. Refresh the roster when you " +
                    "have reception before trying again.";

                setConnectionStatus(uncertain, "error");
                showToast(uncertain);
            } finally {
                setLoading(false);
            }
        }

        /* ----- Edit a booking (feature "editBooking") -----
         *
         * Opens under the shift in My bookings, already set to the
         * shift's current start, finish and flexibility, so only the
         * part being changed needs touching. Save is enabled once
         * something differs and the new times pass the same checks as
         * a booking (ignoring the shift itself). Saving uses the same
         * confirm-don't-guess approach as reliable cancellation.
         */
        function formatShiftSummary(start, end, restriction) {
            return (
                `${formatDateTime(start)} to ${formatDateTime(end)}` +
                ` · flex ${restriction}`
            );
        }

        function checkEditAvailability(event, selection) {
            // Check as if this shift weren't on the roster, for its owner.
            const savedEvents = events;
            const savedLevel = currentClinicalLevel;

            try {
                events = events.filter(item => item.id !== event.id);
                currentClinicalLevel = event.clinicalLevel;

                return checkShiftAvailability(selection);
            } finally {
                events = savedEvents;
                currentClinicalLevel = savedLevel;
            }
        }

        function closeShiftEditor() {
            document.querySelectorAll(".edit-panel").forEach(panel => panel.remove());
        }

        function openShiftEditor(event, item) {
            if (isLoading || !hasLoadedBookings) return;

            const wasOpen = item.nextElementSibling?.classList.contains("edit-panel");
            closeShiftEditor();
            if (wasOpen) return;

            const originalStart = new Date(event.start);
            const originalEnd = new Date(event.end);
            const originalFlex = event.restriction || "N";
            const currentHour = startOfCurrentHour(new Date());
            const started = originalStart < currentHour;

            const panel = document.createElement("div");
            panel.className = "edit-panel";
            panel.innerHTML = `
                <p class="edit-title">Change this shift</p>
                <div class="edit-fields">
                    <label>Start
                        <select data-edit-field="start"></select>
                    </label>
                    <label>Finish
                        <select data-edit-field="finish"></select>
                    </label>
                    <label>Flexibility
                        <select data-edit-field="flex">
                            <option value="N">N — No restriction</option>
                            <option value="A">A</option>
                            <option value="B">B</option>
                            <option value="C">C</option>
                            ${FLEXIBILITY_CODES.includes("Z") ? '<option value="Z">Z</option>' : ""}
                        </select>
                    </label>
                </div>
                ${TEAM_FEATURES.has("flexInfo") ? '<p class="flex-info-line" data-flex-info></p>' : ""}
                <p class="edit-note" ${started ? "" : "hidden"}>
                    This shift has started, so only the finish time and
                    flexibility can change.
                </p>
                <p class="edit-summary" aria-live="polite"></p>
                <p class="edit-problem" role="alert" hidden></p>
                <div class="edit-actions">
                    <button type="button" class="btn-primary btn-small" data-edit-save>
                        Save changes
                    </button>
                    <button type="button" class="btn-secondary btn-small" data-edit-close>
                        Keep as is
                    </button>
                </div>
            `;

            const startSelect = panel.querySelector('[data-edit-field="start"]');
            const finishSelect = panel.querySelector('[data-edit-field="finish"]');
            const flexSelect = panel.querySelector('[data-edit-field="flex"]');
            const summary = panel.querySelector(".edit-summary");
            const problem = panel.querySelector(".edit-problem");
            const saveButton = panel.querySelector("[data-edit-save]");

            // Start: same day as the shift; from now on (or fixed once started).
            const shiftDay = startOfDay(originalStart);

            for (let hour = 0; hour < HOURS_PER_DAY; hour++) {
                const candidate = new Date(shiftDay);
                candidate.setHours(hour, 0, 0, 0);

                if (candidate.getHours() !== hour) continue; // daylight-saving gap

                const allowed = started
                    ? candidate.getTime() === originalStart.getTime()
                    : candidate >= currentHour;

                if (!allowed) continue;

                const option = document.createElement("option");
                option.value = candidate.toISOString();
                option.textContent = formatHour(hour);
                startSelect.appendChild(option);
            }

            startSelect.value = originalStart.toISOString();

            // Always offer the original start, even if it isn't listed above.
            if (startSelect.value === "") {
                const option = document.createElement("option");
                option.value = originalStart.toISOString();
                option.textContent = formatDateTime(originalStart);
                startSelect.prepend(option);
                startSelect.value = option.value;
            }

            startSelect.disabled = started;
            flexSelect.value = originalFlex;

            function fillFinishOptions(keepEnd) {
                const start = new Date(startSelect.value);
                finishSelect.innerHTML = "";

                for (let duration = 1; duration <= MAX_SHIFT_HOURS; duration++) {
                    const end = addHours(start, duration);
                    if (end <= currentHour) continue;

                    const option = document.createElement("option");
                    option.value = end.toISOString();
                    option.textContent =
                        formatHour(end.getHours()) +
                        (isSameDay(end, start) ? "" : " — next day") +
                        ` (${duration} ${duration === 1 ? "hour" : "hours"})`;

                    finishSelect.appendChild(option);
                }

                // Keep the same finish time when only the start changes.
                const wanted = keepEnd.toISOString();
                const match = [...finishSelect.options].find(o => o.value === wanted);

                finishSelect.value = match
                    ? wanted
                    : (finishSelect.options[0]?.value || "");
            }

            function update() {
                const start = new Date(startSelect.value);
                const end = new Date(finishSelect.value);
                const flex = flexSelect.value;

                const changed =
                    start.getTime() !== originalStart.getTime() ||
                    end.getTime() !== originalEnd.getTime() ||
                    flex !== originalFlex;

                problem.hidden = true;
                problem.textContent = "";

                if (!changed) {
                    summary.textContent =
                        "Currently " + formatShiftSummary(originalStart, originalEnd, originalFlex) +
                        ". Change a time or flexibility above.";
                    saveButton.disabled = true;
                    return;
                }

                summary.textContent =
                    "Was " + formatShiftSummary(originalStart, originalEnd, originalFlex) +
                    " → now " + formatShiftSummary(start, end, flex);

                const availability = checkEditAvailability(event, {
                    startDate: start,
                    endDate: end
                });

                if (!availability.available) {
                    problem.textContent = availability.message;
                    problem.hidden = false;
                    saveButton.disabled = true;
                    return;
                }

                saveButton.disabled = false;
            }

            fillFinishOptions(originalEnd);

            startSelect.addEventListener("change", () => {
                fillFinishOptions(new Date(finishSelect.value));
                update();
            });

            finishSelect.addEventListener("change", update);
            flexSelect.addEventListener("change", update);

            if (TEAM_FEATURES.has("flexInfo")) {
                const flexInfoLine = panel.querySelector("[data-flex-info]");
                const showFlexInfo = () =>
                    renderFlexInfoLine(flexInfoLine, flexSelect.value);

                flexSelect.addEventListener("change", showFlexInfo);
                showFlexInfo();
            }

            panel.querySelector("[data-edit-close]")
                .addEventListener("click", closeShiftEditor);

            saveButton.addEventListener("click", () => {
                void saveShiftEdit(event, panel, {
                    start: new Date(startSelect.value),
                    end: new Date(finishSelect.value),
                    restriction: flexSelect.value
                });
            });

            update();
            item.after(panel);
            panel.scrollIntoView({ block: "nearest" });
        }

        async function saveShiftEdit(event, panel, change) {
            if (isLoading) return;

            const problem = panel.querySelector(".edit-problem");
            const saveButton = panel.querySelector("[data-edit-save]");
            const fields = panel.querySelectorAll("select, button");

            setLoading(true);
            fields.forEach(field => { field.disabled = true; });
            saveButton.textContent = "Saving…";
            panel.classList.add("is-saving");
            problem.hidden = true;
            showToast("Saving your changes…");
            setConnectionStatus("Saving the changed shift…", "");

            const request = {
                bookingId: event.id,
                start: change.start.toISOString(),
                end: change.end.toISOString(),
                restriction: change.restriction,
                previousStart: event.start,
                previousEnd: event.end,

                // Recorded in the Change Log as who made the change.
                editedBy: currentUser || ""
            };

            let confirmed = null;
            let rejection = null;
            let lastError = null;

            for (let attempt = 1; attempt <= CANCEL_ATTEMPTS; attempt++) {
                try {
                    const data = await callRosterApi(
                        "editBooking",
                        request,
                        { timeoutMs: CANCEL_ATTEMPT_TIMEOUT_MS }
                    );

                    if (data.success === true) {
                        confirmed = data;
                        break;
                    }

                    lastError = new Error("Apps Script did not confirm the change.");
                } catch (error) {
                    if (error.serverRejected) {
                        rejection = error;
                        break;
                    }

                    lastError = error;
                    console.warn(`Edit attempt ${attempt} not confirmed:`, error);
                }

                if (attempt < CANCEL_ATTEMPTS) {
                    setConnectionStatus("Still saving: checking with the roster…", "");
                    await pause(CANCEL_RETRY_PAUSE_MS);
                }
            }

            // Every reply was lost: look at the roster itself.
            let verifiedByRoster = false;

            if (!confirmed && !rejection) {
                try {
                    const data = await callRosterApi(
                        "getBookings",
                        {},
                        { timeoutMs: CANCEL_ATTEMPT_TIMEOUT_MS }
                    );

                    const booking = data.bookings.find(item => String(item.id) === event.id);

                    applyRosterSnapshot(data);

                    if (
                        booking &&
                        Date.parse(booking.start) === change.start.getTime() &&
                        Date.parse(booking.end) === change.end.getTime() &&
                        (booking.restriction || "N") === change.restriction
                    ) {
                        verifiedByRoster = true;
                    } else {
                        rejection = new Error(
                            "The shift was not changed. Please try again."
                        );
                    }
                } catch (error) {
                    lastError = error;
                }
            }

            try {
                if (confirmed) {
                    applyRosterSnapshot(confirmed);
                    showLoadedConnectionStatus();
                    showHardCopyChangeOutcome("changed", confirmed);
                    return;
                }

                if (verifiedByRoster) {
                    showLoadedConnectionStatus();
                    showToast("Shift changed.");

                    if (
                        shiftNeedsCentralRosteringNotice(event.start, event.end) ||
                        shiftNeedsCentralRosteringNotice(change.start, change.end)
                    ) {
                        showPhoneCountryRostering(
                            "Shift changed.",
                            "This shift is inside the hard-copy roster " +
                            "already sent to Country Rostering. The confirmation of whether " +
                            "they were emailed was lost, so please phone Country Rostering " +
                            "to make sure they know."
                        );
                    }
                    return;
                }

                if (rejection) {
                    setConnectionStatus(rejection.message, "error");
                    showToast(rejection.message);

                    // The editor may have been redrawn away by a roster reload.
                    if (panel.isConnected) {
                        problem.textContent = rejection.message;
                        problem.hidden = false;
                    }
                    return;
                }

                if (lastError) {
                    console.error("Change could not be confirmed:", lastError);
                }

                hasLoadedBookings = false;
                renderAll();

                const uncertain =
                    "Couldn't confirm the change: no reply from the roster. " +
                    "It may still have gone through. Refresh the roster when you " +
                    "have reception before trying again.";

                setConnectionStatus(uncertain, "error");
                showToast(uncertain);
            } finally {
                setLoading(false);

                if (panel.isConnected) {
                    panel.classList.remove("is-saving");
                    saveButton.textContent = "Save changes";
                    panel.querySelectorAll("select, button").forEach(field => {
                        field.disabled = false;
                    });
                    panel.querySelector('[data-edit-field="start"]').disabled =
                        new Date(event.start) < startOfCurrentHour(new Date());
                }
            }
        }

        function getBookingsForHour(hourStart) {
            const hourEnd = addHours(hourStart, 1);

            return events.filter(event => {
                const eventStart = new Date(event.start);
                const eventEnd = new Date(event.end);

                return eventStart < hourEnd && eventEnd > hourStart;
            });
        }

        function getBookingOperationalSummary(event) {
            const codes = new Set();
            let cursor = new Date(event.start);
            const end = new Date(event.end);

            while (cursor < end) {
                const operational = getOperationalStatus(
                    getBookingsForHour(cursor),
                    OPERATIONAL_RULES
                );

                codes.add(operational.code || "None");
                cursor = addHours(cursor, 1);
            }

            return Array.from(codes).join(" / ");
        }

        function renderAll() {
            renderCalendar();
            renderTapSheet();
            if (TEAM_FEATURES.has("tapToBook")) applyTapHighlight();
            renderBookingTable();
            updateBookingSummary();

            if (bookingsModal.classList.contains("active")) {
                renderMyBookings();
            }
        }

            function renderCalendar() {
            const existingDays = document.querySelectorAll(".day");
            const hadDays = existingDays.length > 0;

            const openDates = new Set(
                Array.from(document.querySelectorAll(".day.open"))
                    .map(element => element.dataset.date)
            );

            calendarElement.innerHTML = "";

            if (!hasLoadedBookings && !displayingSavedRoster) {
                calendarElement.innerHTML =
                    '<div class="empty-state">' +
                    'Roster data is not currently verified. Please refresh.' +
                    '</div>';
                return;
            }

            /*
             * Timeline days begin at 08:00.
             *
             * For example, at 06:00 on Monday the current visible
             * roster day is Sunday 08:00 through Monday 07:59.
             */
            const firstRosterDay = startOfRosterDay(new Date());

            for (let offset = 0; offset < DAYS_TO_SHOW; offset++) {
                const date = addDays(firstRosterDay, offset);
                const dateKey = formatDateKey(date);

                const shouldOpen = hadDays
                    ? openDates.has(dateKey)
                    : offset === 0;

                calendarElement.appendChild(
                    createDayElement(date, shouldOpen)
                );
            }
        }

            function createDayElement(date, shouldOpen) {
            const section = document.createElement("section");
            section.className = `day${shouldOpen ? " open" : ""}`;
            section.dataset.date = formatDateKey(date);

            let coveredCrewHours = 0;

            /*
             * The 24 rows represent:
             *
             * 08:00–08:59 on the roster-day date
             * through to
             * 07:00–07:59 on the following calendar date.
             */
            for (
                let rosterHour = 0;
                rosterHour < HOURS_PER_DAY;
                rosterHour++
            ) {
                const absoluteHour =
                    ROSTER_START_HOUR + rosterHour;

                const hourStart = new Date(date);

                /*
                 * JavaScript automatically rolls 24–31 into
                 * the following calendar day.
                 */
                hourStart.setHours(absoluteHour, 0, 0, 0);

                const operationalCrewCount =
                    getBookingsForHour(hourStart)
                        .filter(booking =>
                            CLINICAL_LEVELS.includes(
                                booking.clinicalLevel
                            ) &&
                            booking.clinicalLevel !== "REC"
                        )
                        .length;

                /*
                 * REC observers do not count toward the
                 * two-person operational crew target.
                 */
                coveredCrewHours += Math.min(
                    operationalCrewCount,
                    2
                );
            }

            const targetCrewHours = 2 * HOURS_PER_DAY;

            const coveragePercent = Math.round(
                coveredCrewHours / targetCrewHours * 100
            );

            const heading = document.createElement("div");
            heading.className = "day-heading";
            heading.tabIndex = 0;
            heading.setAttribute("role", "button");
            heading.setAttribute(
                "aria-expanded",
                String(shouldOpen)
            );

            const titleGroup = document.createElement("div");
            titleGroup.className = "day-title-group";

            const toggle = document.createElement("div");
            toggle.className = "day-toggle";
            toggle.textContent = "▼";
            toggle.setAttribute("aria-hidden", "true");

            const title = document.createElement("h3");
            title.textContent = formatDayHeading(date);

            titleGroup.append(toggle, title);

            const subtitle = document.createElement("span");
            subtitle.className = "day-subtitle";

                       const isCurrentRosterDay =
                isSameDay(
                    date,
                    startOfRosterDay(new Date())
                );

            subtitle.textContent =
                (isCurrentRosterDay
                    ? "Current roster day · "
                    : "") +
                "08:00–07:59 next day · " +
                (Date.__dsyAdelaide ? "Adelaide time · " : "") +
                coveragePercent +
                "% crew coverage";

            heading.append(titleGroup, subtitle);

            function toggleDay() {
                const open = section.classList.toggle("open");
                heading.setAttribute("aria-expanded", String(open));
            }

            heading.addEventListener("click", toggleDay);

            heading.addEventListener("keydown", event => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    toggleDay();
                }
            });

            const body = document.createElement("div");
            body.className = "day-body";
            body.id = `day-body-${formatDateKey(date)}`;

            heading.setAttribute("aria-controls", body.id);

            const inner = document.createElement("div");
            inner.className = "day-body-inner";

            for (
                let rosterHour = 0;
                rosterHour < HOURS_PER_DAY;
                rosterHour++
            ) {
                inner.appendChild(
                    createTimelineRow(date, rosterHour)
                );
            }

            body.appendChild(inner);
            section.append(heading, body);

            return section;
        }

              function createTimelineRow(date, rosterHour) {
            /*
             * rosterHour 0 = 08:00 on the roster-day date.
             * rosterHour 23 = 07:00 on the following calendar day.
             */
            const absoluteHour =
                ROSTER_START_HOUR + rosterHour;

            const displayHour =
                absoluteHour % HOURS_PER_DAY;

            const hourStart = new Date(date);

            /*
             * setHours(24+) deliberately rolls into the next date.
             * This matches the existing printable roster logic.
             */
            hourStart.setHours(absoluteHour, 0, 0, 0);

            const bookings = getBookingsForHour(hourStart);
            const bookedCount = bookings.length;

            const operationalCrewCount = bookings.filter(booking =>
                CLINICAL_LEVELS.includes(booking.clinicalLevel) &&
                booking.clinicalLevel !== "REC"
            ).length;

            const recruitCount = bookings.filter(booking =>
                booking.clinicalLevel === "REC"
            ).length;

            const unknownCount = bookings.filter(booking =>
                !CLINICAL_LEVELS.includes(booking.clinicalLevel)
            ).length;

            const operational = getOperationalStatus(
                bookings,
                OPERATIONAL_RULES
            );

            let state = "empty";
            let status = "Needs operational crew (0/2)";

            if (operationalCrewCount === 1) {
                state = "partial";
                status = "One operational crew (1/2)";
            } else if (operationalCrewCount >= 2) {
                state = "covered";
                status = `Crew target (${operationalCrewCount}/2)`;
            }

            if (recruitCount > 0) {
                status +=
                    ` · ${recruitCount} REC observer` +
                    (recruitCount === 1 ? "" : "s");
            }

            if (unknownCount > 0) {
                status += ` · ${unknownCount} level unknown`;
            }

            if (bookedCount >= MAX_CREW) {
                status +=
                    ` · Booking places full (${bookedCount}/${MAX_CREW})`;
            }

            const row = document.createElement("div");
            row.className = "timeline-row";

            // Tap to book: each hour row can be tapped.
            if (TEAM_FEATURES.has("tapToBook")) {
                row.dataset.time = String(hourStart.getTime());
                if (hourStart < startOfCurrentHour(new Date())) {
                    row.classList.add("past");
                }
            }

            const time = document.createElement("div");
            time.className = "timeline-time";

            time.textContent =
                formatHour(displayHour) +
                (absoluteHour >= HOURS_PER_DAY
                    ? " · next day"
                    : "");

            /*
             * Hovering the time shows the actual calendar date/time.
             */
            time.title = formatDateTime(hourStart);

            const nodeContainer = document.createElement("div");
            nodeContainer.className = "timeline-node-container";

            const line = document.createElement("div");
            line.className = `timeline-line line-${state}`;

            const node = document.createElement("div");
            node.className = `timeline-node node-${state}`;

            nodeContainer.append(line, node);

            const content = document.createElement("div");
            content.className = "timeline-content";

            const chips = document.createElement("div");
            chips.className = "crew-chips";

            if (!bookings.length) {
                const empty = document.createElement("span");
                empty.className = "empty-chip";
                empty.textContent = "No crew assigned";
                chips.appendChild(empty);
            } else {
                bookings.forEach(event => {
                    const chip = document.createElement("span");
                    chip.className = "chip";

                    const levelLabel = event.clinicalLevel === "REC"
                        ? "REC observer"
                        : event.clinicalLevel || "Level unknown";

                    chip.textContent =
                        `${event.user} · ${levelLabel}` +
                        ` · Flex ${flexibilityLabel(event)}`;

                    chips.appendChild(chip);
                });
            }

            const badges = document.createElement("div");
            badges.className = "status-group";

            const badge = document.createElement("span");
            badge.className = `status-badge status-${state}`;
            badge.textContent = status;

            const operationalBadge = document.createElement("span");

            operationalBadge.className =
                "status-badge " +
                (operational.review
                    ? "status-partial"
                    : "status-operational");

            operationalBadge.textContent =
                `Op: ${operational.code || "None"}`;

            operationalBadge.title = operational.reason;

            badges.append(badge, operationalBadge);
            content.append(chips, badges);
            row.append(time, nodeContainer, content);

            return row;
        }

        function renderBookingTable() {
            bookingTableBody.innerHTML = "";

            if (!hasLoadedBookings && !displayingSavedRoster) {
                bookingTableBody.innerHTML =
                    '<tr><td colspan="8" class="empty-state">' +
                    'Refresh to load verified bookings.' +
                    '</td></tr>';
                return;
            }

            const query =
                searchInput.value.trim().toLocaleLowerCase();

            const now = new Date();

            const filtered = [...events]
                .filter(event => new Date(event.end) > now)
                .filter(event => {
                    if (!query) return true;

                    const searchable =
                        `${event.user} ${event.clinicalLevel} ` +
                        `${flexibilityLabel(event)} ` +
                        formatDateTime(new Date(event.start));

                    return searchable
                        .toLocaleLowerCase()
                        .includes(query);
                })
                .sort((a, b) => new Date(a.start) - new Date(b.start));

            if (!filtered.length) {
                bookingTableBody.innerHTML =
                    '<tr><td colspan="8" class="empty-state">' +
                    'No active bookings found.' +
                    '</td></tr>';
                return;
            }

            filtered.forEach(event => {
                const start = new Date(event.start);
                const end = new Date(event.end);
                const duration = (end - start) / 3600000;
                const row = document.createElement("tr");

                const levelLabel = event.clinicalLevel === "REC"
                    ? "REC — Observer"
                    : event.clinicalLevel || "Unknown";

                row.innerHTML = `
                    <td><strong>${escapeHtml(event.user)}</strong></td>
                    <td>${escapeHtml(levelLabel)}</td>
                    <td>${escapeHtml(flexibilityLabel(event))}</td>
                    <td>${escapeHtml(getBookingOperationalSummary(event))}</td>
                    <td>${escapeHtml(formatDateTime(start))}</td>
                    <td>${escapeHtml(formatDateTime(end))}</td>
                    <td>${duration} ${duration === 1 ? "hour" : "hours"}</td>
                    <td>
                        <button
                            class="btn-danger btn-small"
                            type="button"
                            data-cancel-id="${escapeHtml(event.id)}"
                        >Cancel</button>
                    </td>
                `;

                const cancelButton =
                    row.querySelector("[data-cancel-id]");

                cancelButton.disabled =
                    isLoading || !hasLoadedBookings || !submissionStatusLoaded;

                cancelButton.addEventListener(
                    "click",
                    () => cancelShift(event.id)
                );

                bookingTableBody.appendChild(row);
            });
        }
        function readMessageDeleteTokens() {
            try {
                const stored = localStorage.getItem(
                    MESSAGE_DELETE_TOKENS_STORAGE_KEY
                );

                if (!stored) {
                    return {};
                }

                const parsed = JSON.parse(stored);

                return parsed &&
                    typeof parsed === "object" &&
                    !Array.isArray(parsed)
                    ? parsed
                    : {};
            } catch (error) {
                console.warn(
                    "Unable to read message deletion keys:",
                    error
                );

                return {};
            }
        }

        function saveMessageDeleteTokens(tokens) {
            try {
                localStorage.setItem(
                    MESSAGE_DELETE_TOKENS_STORAGE_KEY,
                    JSON.stringify(tokens)
                );
            } catch (error) {
                console.warn(
                    "Unable to save message deletion keys:",
                    error
                );

                showToast(
                    "This browser could not save the private delete key."
                );
            }
        }

        function createDeleteToken() {
            if (
                window.crypto &&
                typeof window.crypto.getRandomValues === "function"
            ) {
                const bytes = new Uint8Array(32);

                window.crypto.getRandomValues(bytes);

                return Array.from(bytes)
                    .map(byte =>
                        byte.toString(16).padStart(2, "0")
                    )
                    .join("");
            }

            throw new Error(
                "Your browser cannot securely create a message deletion key."
            );
        }

        function updateMessageCharacterCount() {
            messageCharacterCount.textContent =
                `${messageTextInput.value.length} / 2000`;
        }

        function setMessagesLoading(loading) {
            messagesLoading = loading;

            messagesButton.disabled = loading;
            postMessageButton.disabled = loading;
            refreshMessagesButton.disabled = loading;
            messageTextInput.disabled = loading;
        }

        function normaliseMessage(message) {
            return {
                id: String(message.id || ""),
                team: String(message.team || ""),
                author: String(message.author || "").trim(),
                text: String(message.text || "").trim(),
                timestamp: String(
                    message.timestamp || message.createdAt || ""
                ),
                createdAt: String(message.createdAt || "")
            };
        }

        function isValidMessage(message) {
            const createdAt = new Date(
                message.createdAt || message.timestamp
            );

            return Boolean(
                message.id &&
                message.author &&
                message.text &&
                normaliseName(message.team) === normaliseName(TEAM_NAME) &&
                Number.isFinite(createdAt.getTime())
            );
        }

        function applyMessagesSnapshot(data) {
            if (
                !data ||
                data.success !== true ||
                !Array.isArray(data.messages) ||
                normaliseName(data.team) !== normaliseName(TEAM_NAME)
            ) {
                throw new Error(
                    "The message board did not return a valid team message list."
                );
            }

            messages = data.messages
                .map(normaliseMessage)
                .filter(isValidMessage);

            renderMessages();

            if (messagesModal.classList.contains("active")) {
                markMessagesSeen(messages);
            }
        }

        /* ----- New-message badge (feature "messageBadge") ----- */
        function messageTime(message) {
            return Date.parse(message.createdAt || message.timestamp);
        }

        function readMessagesSeenAt() {
            try {
                const value = Number(
                    localStorage.getItem(MESSAGES_SEEN_STORAGE_KEY)
                );

                return Number.isFinite(value) && value > 0 ? value : null;
            } catch (error) {
                return null;
            }
        }

        function markMessagesSeen(list) {
            if (!TEAM_FEATURES.has("messageBadge")) return;

            const newest = Math.max(
                Date.now(),
                ...list.map(messageTime).filter(Number.isFinite)
            );

            try {
                localStorage.setItem(
                    MESSAGES_SEEN_STORAGE_KEY,
                    String(newest)
                );
            } catch (error) {
                // Private browsing: the badge simply shows again next visit.
            }

            setMessagesBadge(0);
        }

        function countNewMessages(list) {
            const seenAt =
                readMessagesSeenAt() ??
                Date.now() - NEW_MESSAGE_FIRST_VISIT_DAYS * 86400000;

            return list.filter(message =>
                messageTime(message) > seenAt &&
                normaliseName(message.author) !== normaliseName(currentUser)
            ).length;
        }

        function setMessagesBadge(count) {
            messagesBadge.hidden = count === 0;
            messagesBadge.textContent = count > 9 ? "9+" : String(count);

            if (count === 0) {
                messagesButton.removeAttribute("aria-label");
            } else {
                messagesButton.setAttribute(
                    "aria-label",
                    `Team messages, ${count} new`
                );
            }
        }

        async function checkForNewMessages() {
            if (
                !TEAM_FEATURES.has("messageBadge") ||
                messagesModal.classList.contains("active")
            ) {
                return;
            }

            try {
                const data = await callRosterApi(
                    "getMessages",
                    {},
                    { timeoutMs: 30000 }
                );

                if (
                    !data ||
                    data.success !== true ||
                    !Array.isArray(data.messages) ||
                    messagesModal.classList.contains("active")
                ) {
                    return;
                }

                setMessagesBadge(countNewMessages(
                    data.messages
                        .map(normaliseMessage)
                        .filter(isValidMessage)
                ));
            } catch (error) {
                // The badge is a convenience: never interrupt the roster.
                console.warn("New-message check failed:", error);
            }
        }

        async function loadMessages() {
            if (messagesLoading) {
                return;
            }

            setMessagesLoading(true);

            try {
                const data = await callRosterApi("getMessages");

                applyMessagesSnapshot(data);
            } catch (error) {
                console.error("Unable to load team messages:", error);

                messagesList.innerHTML = "";

                const errorState = document.createElement("div");
                errorState.className = "empty-state";
                errorState.textContent =
                    error.message ||
                    "Unable to load team messages.";

                messagesList.appendChild(errorState);
                showToast(errorState.textContent);
            } finally {
                setMessagesLoading(false);
            }
        }

        async function openMessagesModal() {
            messagesModalReturnFocus = document.activeElement;

            document.getElementById("messagesTeamName").textContent =
                TEAM_NAME;

            messageTextInput.value = "";
            updateMessageCharacterCount();

            messagesModal.classList.add("active");

            messagesList.innerHTML = "";

            const loadingState = document.createElement("div");
            loadingState.className = "empty-state";
            loadingState.textContent = "Loading team messages…";

            messagesList.appendChild(loadingState);

            messageTextInput.focus();

            await loadMessages();
        }

        function closeMessagesModal() {
            messagesModal.classList.remove("active");
            messagesModalReturnFocus?.focus();
        }

        function formatMessageTimestamp(value) {
            const date = new Date(value);

            if (!Number.isFinite(date.getTime())) {
                return "Time unavailable";
            }

            return date.toLocaleString("en-AU", {
                weekday: "short",
                day: "numeric",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                hour12: false
            });
        }

        function renderMessages() {
            messagesList.innerHTML = "";

            if (!messages.length) {
                const empty = document.createElement("div");
                empty.className = "empty-state";
                empty.textContent =
                    `No team messages have been posted for ${TEAM_NAME} yet.`;

                messagesList.appendChild(empty);
                return;
            }

            const deleteTokens = readMessageDeleteTokens();

            messages.forEach(message => {
                const item = document.createElement("article");
                item.className = "message-item";

                const header = document.createElement("div");
                header.className = "message-item-header";

                const authorDetails = document.createElement("div");

                const author = document.createElement("div");
                author.className = "message-author";
                author.textContent = message.author;

                const timestamp = document.createElement("div");
                timestamp.className = "message-time";
                timestamp.textContent =
                    formatMessageTimestamp(
                        message.timestamp || message.createdAt
                    );

                authorDetails.append(author, timestamp);

                const actions = document.createElement("div");
                actions.className = "message-actions";

                /*
                 * Only this posting browser receives its private
                 * deletion key, so only it gets the normal Delete button.
                 */
                if (deleteTokens[message.id] || (ROSTER_BACKEND && ROSTER_BACKEND.isMyMessage(message.id))) {
                    const deleteButton =
                        document.createElement("button");

                    deleteButton.className =
                        "btn-danger btn-small";

                    deleteButton.type = "button";
                    deleteButton.textContent = "Delete";

                    deleteButton.addEventListener("click", () => {
                        void deleteOwnMessage(message.id);
                    });

                    actions.appendChild(deleteButton);
                }

                const managerDeleteButton =
                    document.createElement("button");

                managerDeleteButton.className =
                    "btn-secondary btn-small";

                managerDeleteButton.type = "button";
                managerDeleteButton.textContent = "Manager delete";

                managerDeleteButton.addEventListener("click", () => {
                    void deleteMessageAsManager(message.id);
                });

                actions.appendChild(managerDeleteButton);
                header.append(authorDetails, actions);

                const text = document.createElement("div");
                text.className = "message-text";

                /*
                 * textContent prevents notes from being interpreted
                 * as HTML or JavaScript.
                 */
                text.textContent = message.text;

                item.append(header, text);
                messagesList.appendChild(item);
            });
        }

        async function postMessage(event) {
            event.preventDefault();

            if (messagesLoading) {
                return;
            }

            const author = currentUser.trim();
            const text = messageTextInput.value.trim();

            if (!author) {
                showToast(
                    "Enter your name in the header before posting a message."
                );

                closeMessagesModal();
                nameInput.focus();

                return;
            }

            if (!text) {
                showToast("Please write a message before posting.");
                messageTextInput.focus();
                return;
            }

            if (text.length > 2000) {
                showToast("Messages must contain no more than 2,000 characters.");
                return;
            }

            let id;
            let deleteToken;

            try {
                id = createId();
                deleteToken = createDeleteToken();
            } catch (error) {
                showToast(error.message);
                return;
            }

            setMessagesLoading(true);

            try {
                const data = await callRosterApi("addMessage", {
                    id,
                    author,
                    text,
                    deleteToken
                });

                const deleteTokens = readMessageDeleteTokens();

                /*
                 * Store only the private key for messages posted by
                 * this browser. The backend stores only its hash.
                 */
                deleteTokens[id] = deleteToken;
                saveMessageDeleteTokens(deleteTokens);

                applyMessagesSnapshot(data);

                messageTextInput.value = "";
                updateMessageCharacterCount();

                showToast("Team message posted.");
                messageTextInput.focus();
            } catch (error) {
                console.error("Unable to post team message:", error);
                showToast(
                    error.message || "Unable to post the team message."
                );
            } finally {
                setMessagesLoading(false);
            }
        }

        async function deleteOwnMessage(messageId) {
            if (messagesLoading) {
                return;
            }

            const deleteTokens = readMessageDeleteTokens();
            const deleteToken =
                deleteTokens[messageId] || (ROSTER_BACKEND ? "signed-in" : "");

            if (!deleteToken) {
                showToast(
                    "This browser does not have the private delete key."
                );

                return;
            }

            if (!window.confirm("Delete this team message?")) {
                return;
            }

            setMessagesLoading(true);

            try {
                const data = await callRosterApi("deleteMessage", {
                    messageId,
                    deleteToken
                });

                delete deleteTokens[messageId];
                saveMessageDeleteTokens(deleteTokens);

                applyMessagesSnapshot(data);
                showToast("Team message deleted.");
            } catch (error) {
                console.error("Unable to delete team message:", error);
                showToast(
                    error.message || "Unable to delete the team message."
                );
            } finally {
                setMessagesLoading(false);
            }
        }

        async function deleteMessageAsManager(messageId) {
            if (messagesLoading) {
                return;
            }

            const confirmed = window.confirm(
                "Manager delete will permanently remove this message. Continue?"
            );

            if (!confirmed) {
                return;
            }

            const managerPassword = askManagerPassword(
                "Enter the roster manager password:"
            );

            if (!managerPassword) {
                return;
            }

            setMessagesLoading(true);

            try {
                const data = await callRosterApi("deleteMessage", {
                    messageId,
                    managerPassword
                });

                const deleteTokens = readMessageDeleteTokens();

                delete deleteTokens[messageId];
                saveMessageDeleteTokens(deleteTokens);

                applyMessagesSnapshot(data);
                showToast("Team message deleted by manager.");
            } catch (error) {
                console.error("Manager message deletion failed:", error);
                showToast(
                    error.message || "Unable to delete the team message."
                );
            } finally {
                setMessagesLoading(false);
            }
        }
        /* ----- Hours report (features "myHours" and "teamHours") -----
         *
         * Rostered hours worked out from the bookings the page has
         * already loaded (active bookings only; cancelled shifts are
         * not counted). People are matched by the name they typed.
         * My hours: rolling total for the last 4 weeks up to now.
         * Team hours (manager controls): every crew member over 2 to 8
         * weeks, or between two dates.
         */
        function setupHoursReport() {
            if (TEAM_FEATURES.has("myHours")) {
                const myHoursButton = document.createElement("button");
                myHoursButton.id = "myHoursButton";
                myHoursButton.className = "btn-secondary";
                myHoursButton.type = "button";
                myHoursButton.textContent = "My hours";
                myHoursButton.addEventListener(
                    "click",
                    () => openHoursModal("mine")
                );
                document.getElementById("myBookingsButton").after(myHoursButton);
            }

            // Beside "Edit sent cut-off" in Manager controls.
            if (TEAM_FEATURES.has("teamHours")) {
                const teamHoursButton = document.createElement("button");
                teamHoursButton.id = "teamHoursButton";
                teamHoursButton.className = "btn-secondary";
                teamHoursButton.type = "button";
                teamHoursButton.textContent = "Team hours";
                teamHoursButton.addEventListener("click", openTeamHours);
                document.getElementById("editRosterSentUntilButton")
                    .after(teamHoursButton);
            }

            hoursModal = document.createElement("div");
            hoursModal.id = "hoursModal";
            hoursModal.className = "modal-overlay";
            hoursModal.innerHTML = `
                <div
                    class="modal hours-modal"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="hoursModalTitle"
                >
                    <div class="modal-header">
                        <h3 id="hoursModalTitle"></h3>
                        <button
                            id="closeHoursModalButton"
                            class="btn-secondary btn-small"
                            type="button"
                        >
                            Close
                        </button>
                    </div>
                    <div id="hoursModalBody"></div>
                </div>`;

            document.body.appendChild(hoursModal);
            hoursModalBody = document.getElementById("hoursModalBody");

            document.getElementById("closeHoursModalButton")
                .addEventListener("click", closeHoursModal);

            hoursModal.addEventListener("click", event => {
                if (event.target === hoursModal) {
                    closeHoursModal();
                }
            });

            document.addEventListener("keydown", event => {
                if (
                    event.key === "Escape" &&
                    hoursModal.classList.contains("active")
                ) {
                    closeHoursModal();
                }
            });
        }

        function openHoursModal(mode) {
            if (!hasLoadedBookings || isLoading) {
                showToast("Please wait for the roster to load.");
                return;
            }

            hoursModalReturnFocus = document.activeElement;

            document.getElementById("hoursModalTitle").textContent =
                mode === "mine" ? "My hours" : `${TEAM_NAME} team hours`;

            if (mode === "mine") {
                renderMyHours();
            } else {
                renderTeamHours();
            }

            hoursModal.classList.add("active");
            document.getElementById("closeHoursModalButton").focus();
        }

        /*
         * Team hours needs the roster manager password, checked by the
         * Apps Script action "verifyManagerPassword". Once accepted it
         * is not asked again until the page is reloaded.
         */
        async function openTeamHours() {
            if (!hasLoadedBookings || isLoading) {
                showToast("Please wait for the roster to load.");
                return;
            }

            if (!teamHoursUnlocked) {
                const managerPassword = askManagerPassword(
                    "Enter the roster manager password to view team hours:"
                );

                if (!managerPassword) return;

                const button = document.getElementById("teamHoursButton");
                button.disabled = true;

                try {
                    const result = await callRosterApi(
                        "verifyManagerPassword",
                        { managerPassword }
                    );

                    if (!result || result.success !== true) {
                        throw new Error("The password could not be checked.");
                    }

                    teamHoursUnlocked = true;
                } catch (error) {
                    const message = String(error.message || "");

                    showToast(
                        /unknown action/i.test(message)
                            ? "Team hours needs the roster's Google script " +
                              "updating before it can check the password."
                            : message || "The password could not be checked."
                    );
                    return;
                } finally {
                    button.disabled = false;
                }
            }

            openHoursModal("team");
        }

        function closeHoursModal() {
            hoursModal.classList.remove("active");
            hoursModalReturnFocus?.focus();
        }

        function formatHoursValue(hours) {
            return String(Math.round(hours * 10) / 10);
        }

        function formatHoursDate(date) {
            return date.toLocaleDateString("en-AU", {
                weekday: "short",
                day: "numeric",
                month: "short"
            });
        }

        function parseDateInput(value) {
            const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value || "");

            return match
                ? new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
                : null;
        }

        // Hours of a booking inside [from, to).
        function bookingHoursBetween(event, from, to) {
            const start = Math.max(Date.parse(event.start), from.getTime());
            const end = Math.min(Date.parse(event.end), to.getTime());

            return end > start ? (end - start) / HOURS_MS : 0;
        }

        // Whole weeks ending now; the last week runs up to this moment.
        function rollingWeeks(count) {
            const now = new Date();
            const first = addDays(startOfDay(now), -(7 * count - 1));
            const weeks = [];

            for (let index = 0; index < count; index++) {
                const from = addDays(first, 7 * index);
                const last = index === count - 1;

                weeks.push({
                    from,
                    to: last ? now : addDays(from, 7),
                    label:
                        formatHoursDate(from) + " – " +
                        formatHoursDate(last ? now : addDays(from, 6))
                });
            }

            return weeks;
        }

        function summariseHours(bookings, from, to, weeks) {
            const people = new Map();

            bookings
                .slice()
                .sort((a, b) => Date.parse(a.start) - Date.parse(b.start))
                .forEach(event => {
                    const hours = bookingHoursBetween(event, from, to);

                    if (hours <= 0) return;

                    const key = normaliseName(event.user);

                    if (!people.has(key)) {
                        people.set(key, {
                            name: event.user,
                            levels: new Set(),
                            shifts: [],
                            total: 0,
                            perWeek: weeks.map(() => 0)
                        });
                    }

                    const person = people.get(key);

                    person.name = event.user;
                    if (event.clinicalLevel) person.levels.add(event.clinicalLevel);
                    person.shifts.push({ event, hours });
                    person.total += hours;

                    weeks.forEach((week, index) => {
                        person.perWeek[index] +=
                            bookingHoursBetween(event, week.from, week.to);
                    });
                });

            return Array.from(people.values());
        }

        function renderMyHours() {
            const name = (nameInput.value || currentUser || "").trim();

            if (!name) {
                hoursModalBody.innerHTML = `
                    <div class="empty-state">
                        Type your name at the top of the page, then open My hours again.
                    </div>`;
                return;
            }

            const weeks = rollingWeeks(MY_HOURS_WEEKS);
            const from = weeks[0].from;
            const to = weeks[weeks.length - 1].to;

            const mine = events.filter(event =>
                normaliseName(event.user) === normaliseName(name)
            );

            const person = summariseHours(mine, from, to, weeks)[0] || {
                total: 0,
                shifts: [],
                perWeek: weeks.map(() => 0)
            };

            const weekRows = weeks.map((week, index) => `
                <tr>
                    <td>${escapeHtml(week.label)}</td>
                    <td>${formatHoursValue(person.perWeek[index])} h</td>
                </tr>`).join("");

            const shiftRows = person.shifts.map(({ event, hours }) => `
                <li>
                    ${escapeHtml(formatHoursDate(new Date(event.start)))}
                    ${escapeHtml(formatHour(new Date(event.start).getHours()))}–${escapeHtml(formatHour(new Date(event.end).getHours()))}
                    · ${formatHoursValue(hours)} h
                </li>`).join("");

            hoursModalBody.innerHTML = `
                <p class="field-help">
                    Rostered hours for <strong>${escapeHtml(name)}</strong>,
                    ${escapeHtml(formatHoursDate(from))} to now.
                </p>

                <div class="hours-total">
                    <span>${formatHoursValue(person.total)} hours</span>
                    in the last ${MY_HOURS_WEEKS} weeks ·
                    ${person.shifts.length} shift${person.shifts.length === 1 ? "" : "s"}
                </div>

                <div class="table-wrapper">
                    <table>
                        <thead><tr><th>Week</th><th>Hours</th></tr></thead>
                        <tbody>${weekRows}</tbody>
                    </table>
                </div>

                ${shiftRows ? `<ul class="hours-shift-list">${shiftRows}</ul>` : ""}

                <p class="field-help">
                    Counts booked shifts on this roster that match the name at
                    the top of the page exactly. Cancelled shifts are not counted,
                    and a shift still in progress counts up to now.
                </p>`;
        }

        function renderTeamHours() {
            const today = formatDateKey(new Date());
            const fourWeeksAgo = formatDateKey(addDays(new Date(), -27));

            const options = TEAM_HOURS_WEEK_CHOICES.map(weeks => `
                <option value="${weeks}">Last ${weeks} weeks</option>`).join("");

            hoursModalBody.innerHTML = `
                <div class="hours-controls">
                    <label class="field">
                        <span>Period</span>
                        <select id="teamHoursPeriod">
                            ${options}
                            <option value="custom">Choose dates…</option>
                        </select>
                    </label>

                    <label class="field" data-hours-custom hidden>
                        <span>From</span>
                        <input id="teamHoursFrom" type="date" value="${fourWeeksAgo}">
                    </label>

                    <label class="field" data-hours-custom hidden>
                        <span>To (inclusive)</span>
                        <input id="teamHoursTo" type="date" value="${today}">
                    </label>

                    <button
                        id="teamHoursCsvButton"
                        class="btn-secondary"
                        type="button"
                    >
                        Download CSV
                    </button>
                </div>

                <div id="teamHoursResults"></div>

                <p class="field-help">
                    Rostered hours from active bookings on this roster. Cancelled
                    shifts are not counted, recruits are included, and shifts
                    crossing the start or end of the period count only the
                    hours inside it. People are matched by the name they typed.
                </p>`;

            const periodSelect = document.getElementById("teamHoursPeriod");
            periodSelect.value = teamHoursPeriod;

            periodSelect.addEventListener("change", () => {
                teamHoursPeriod = periodSelect.value;
                renderTeamHoursResults();
            });

            ["teamHoursFrom", "teamHoursTo"].forEach(id => {
                document.getElementById(id)
                    .addEventListener("change", renderTeamHoursResults);
            });

            document.getElementById("teamHoursCsvButton")
                .addEventListener("click", downloadTeamHoursCsv);

            renderTeamHoursResults();
        }

        function similarNames(first, second) {
            const a = first.replace(/[^a-z]/g, "");
            const b = second.replace(/[^a-z]/g, "");

            if (a === b) return true;
            if (Math.min(a.length, b.length) < 5) return false;
            if (Math.abs(a.length - b.length) > 2) return false;

            // Edit distance of 2 or less.
            let previous = Array.from({ length: b.length + 1 }, (_, i) => i);

            for (let i = 1; i <= a.length; i++) {
                const current = [i];

                for (let j = 1; j <= b.length; j++) {
                    current[j] = Math.min(
                        previous[j] + 1,
                        current[j - 1] + 1,
                        previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
                    );
                }

                previous = current;
            }

            return previous[b.length] <= 2;
        }

        function renderTeamHoursResults() {
            const results = document.getElementById("teamHoursResults");
            const custom = teamHoursPeriod === "custom";

            hoursModalBody
                .querySelectorAll("[data-hours-custom]")
                .forEach(element => { element.hidden = !custom; });

            let from;
            let to;
            let weeks = [];
            let periodText;

            if (custom) {
                const fromDate = parseDateInput(
                    document.getElementById("teamHoursFrom").value
                );
                const toDate = parseDateInput(
                    document.getElementById("teamHoursTo").value
                );

                if (!fromDate || !toDate || toDate < fromDate) {
                    teamHoursRows = [];
                    results.innerHTML = `
                        <div class="empty-state">
                            Choose a From date on or before the To date.
                        </div>`;
                    return;
                }

                from = fromDate;
                to = addDays(toDate, 1);
                periodText =
                    formatHoursDate(fromDate) + " to " + formatHoursDate(toDate);

                if (to > new Date()) {
                    periodText += " (includes shifts booked ahead)";
                }
            } else {
                weeks = rollingWeeks(Number(teamHoursPeriod));
                from = weeks[0].from;
                to = weeks[weeks.length - 1].to;
                periodText = formatHoursDate(from) + " to now";
            }

            const people = summariseHours(events, from, to, weeks)
                .sort((a, b) =>
                    b.total - a.total || a.name.localeCompare(b.name)
                );

            people.forEach(person => {
                const key = normaliseName(person.name);

                person.similar = people
                    .filter(other =>
                        other !== person &&
                        similarNames(key, normaliseName(other.name))
                    )
                    .map(other => other.name);
            });

            teamHoursRows = people;
            teamHoursColumns = weeks;

            if (people.length === 0) {
                results.innerHTML = `
                    <p class="field-help">${escapeHtml(periodText)}</p>
                    <div class="empty-state">No booked hours in this period.</div>`;
                return;
            }

            const teamTotal = people.reduce((sum, person) => sum + person.total, 0);

            const weekHeads = weeks.map((week, index) => `
                <th title="${escapeHtml(week.label)}">Wk ${index + 1}</th>`).join("");

            const rows = people.map(person => `
                <tr>
                    <td>
                        ${escapeHtml(person.name)}
                        ${person.similar.length
                            ? `<div class="hours-similar">Similar name: ${escapeHtml(person.similar.join(", "))}</div>`
                            : ""}
                    </td>
                    <td>${escapeHtml(Array.from(person.levels).join(", "))}</td>
                    <td>${person.shifts.length}</td>
                    <td><strong>${formatHoursValue(person.total)}</strong></td>
                    ${person.perWeek.map(hours => `<td>${formatHoursValue(hours)}</td>`).join("")}
                </tr>`).join("");

            const weekKey = weeks.length
                ? `<p class="field-help">${weeks.map((week, index) =>
                    `Wk ${index + 1}: ${escapeHtml(week.label)}`).join(" · ")}</p>`
                : "";

            results.innerHTML = `
                <p class="field-help">
                    ${escapeHtml(periodText)} · ${people.length}
                    ${people.length === 1 ? "person" : "people"} ·
                    ${formatHoursValue(teamTotal)} hours in total
                </p>

                <div class="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Level</th>
                                <th>Shifts</th>
                                <th>Total h</th>
                                ${weekHeads}
                            </tr>
                        </thead>
                        <tbody>${rows}</tbody>
                    </table>
                </div>

                ${weekKey}`;
        }

        function downloadTeamHoursCsv() {
            if (teamHoursRows.length === 0) {
                showToast("No hours to download for this period.");
                return;
            }

            const rows = [[
                "Name",
                "Level",
                "Shifts",
                "Total hours",
                ...teamHoursColumns.map(week => week.label),
                "Similar names"
            ]];

            teamHoursRows.forEach(person => {
                rows.push([
                    person.name,
                    Array.from(person.levels).join(", "),
                    person.shifts.length,
                    formatHoursValue(person.total),
                    ...person.perWeek.map(formatHoursValue),
                    person.similar.join(", ")
                ]);
            });

            downloadCSV(
                rows,
                `${TEAM_NAME}_Team_Hours_${formatDateKey(new Date())}.csv`
            );

            showToast("Team hours CSV downloaded.");
        }

        function renderFlexInfoLine(element, code) {
            const info = FLEX_INFO[code];

            if (!element || !info) {
                if (element) element.textContent = "";
                return;
            }

            element.innerHTML = `
                <strong>${escapeHtml(code)} – ${escapeHtml(info.title)}:</strong>
                ${escapeHtml(info.short)}
                <button type="button" class="link-button">More info</button>`;

            element.querySelector("button")
                .addEventListener("click", () => openFlexInfo(code));
        }

        function setupFlexInfo() {
            const help = document.getElementById("restrictionHelp");
            help.classList.add("flex-info-line");

            const update = () => renderFlexInfoLine(help, restrictionSelect.value);
            restrictionSelect.addEventListener("change", update);
            update();

            const tick = yes => yes
                ? '<span class="flex-yes" aria-label="Yes">✓</span>'
                : '<span class="flex-no" aria-label="No">✗</span>';

            const rows = ["N", "C", "B", "A", "Z"].map(code => {
                const info = FLEX_INFO[code];
                const cells = info.grid
                    ? info.grid.map(value => `<td>${tick(value)}</td>`).join("")
                    : `<td colspan="6" class="flex-grid-note">${escapeHtml(info.gridText)}</td>`;

                return `
                    <tr data-flex-row="${code}">
                        <th scope="row">${code}<span>${escapeHtml(info.title)}</span></th>
                        ${cells}
                    </tr>`;
            }).join("");

            const list = (heading, items) => items.length
                ? `<p class="flex-list-heading">${heading}</p>
                   <ul>${items.map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`
                : "";

            const sections = ["N", "C", "B", "A", "Z"].map(code => {
                const info = FLEX_INFO[code];

                return `
                    <section class="flex-detail" data-flex-detail="${code}">
                        <h4>${code} = ${escapeHtml(info.title)}</h4>
                        <p>${escapeHtml(info.summary)}</p>
                        ${list("This includes being available to:", info.includes)}
                        ${list("This excludes being available to:", info.excludes)}
                        ${(info.notes || []).map(note => `<p>${escapeHtml(note)}</p>`).join("")}
                        ${info.local ? `<p class="flex-local">${escapeHtml(info.local)}</p>` : ""}
                    </section>`;
            }).join("");

            flexInfoModal = document.createElement("div");
            flexInfoModal.id = "flexInfoModal";
            flexInfoModal.className = "modal-overlay";
            flexInfoModal.innerHTML = `
                <div
                    class="modal flex-info-modal"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="flexInfoTitle"
                >
                    <div class="modal-header">
                        <h3 id="flexInfoTitle">Flexibility codes</h3>
                        <button
                            id="closeFlexInfoButton"
                            class="btn-secondary btn-small"
                            type="button"
                        >
                            Close
                        </button>
                    </div>

                    <p class="field-help">
                        Which events a crew can be tasked to. P = priority.
                    </p>

                    <div class="table-wrapper">
                        <table class="flex-grid">
                            <thead>
                                <tr>
                                    <th rowspan="2">Code</th>
                                    <th colspan="3">Own catchment</th>
                                    <th colspan="3">Neighbouring</th>
                                </tr>
                                <tr>
                                    <th>P1–3</th><th>P4–5</th><th>P6–8</th>
                                    <th>P1–3</th><th>P4–5</th><th>P6–8</th>
                                </tr>
                            </thead>
                            <tbody>${rows}</tbody>
                        </table>
                    </div>

                    ${sections}

                    <p class="field-help">From ${escapeHtml(FLEX_INFO_SOURCE)}.</p>
                </div>`;

            document.body.appendChild(flexInfoModal);

            document.getElementById("closeFlexInfoButton")
                .addEventListener("click", closeFlexInfo);

            flexInfoModal.addEventListener("click", event => {
                if (event.target === flexInfoModal) closeFlexInfo();
            });

            document.addEventListener("keydown", event => {
                if (
                    event.key === "Escape" &&
                    flexInfoModal.classList.contains("active")
                ) {
                    event.stopPropagation();
                    closeFlexInfo();
                }
            }, true);
        }

        function openFlexInfo(code) {
            flexInfoReturnFocus = document.activeElement;

            flexInfoModal
                .querySelectorAll("[data-flex-row], [data-flex-detail]")
                .forEach(element => {
                    const match =
                        (element.dataset.flexRow || element.dataset.flexDetail) === code;
                    element.classList.toggle("flex-current", match);
                });

            flexInfoModal.classList.add("active");
            document.getElementById("closeFlexInfoButton").focus();
            flexInfoModal.querySelector(".modal").scrollTop = 0;
        }

        function closeFlexInfo() {
            flexInfoModal.classList.remove("active");
            flexInfoReturnFocus?.focus();
        }

        function setupSectionLayout() {
            const container = document.querySelector(".container");
            const header = container.querySelector("header");
            const bookingCard = bookButton.closest("section.card");
            const managerPanel =
                document.getElementById("managerControlsPanel");
            const viewSwitcher = timelineTab.closest(".view-switcher");

            document.body.classList.add("section-layout");

            // Bar shown on the Roster and Book a shift screens.
            const screenBar = document.createElement("div");
            screenBar.id = "screenBar";
            screenBar.className = "screen-bar";
            screenBar.innerHTML = `
                <button type="button" class="btn-secondary" data-go="home">
                    ← Home
                </button>
                <h2 id="screenTitle"></h2>`;
            header.after(screenBar);

            // Home: the two main buttons, the everyday buttons, then
            // Manager controls at the bottom.
            const homeScreen = document.createElement("div");
            homeScreen.id = "homeScreen";
            homeScreen.innerHTML = `
                <div class="home-main">
                    <button type="button" class="btn-primary home-button" data-go="roster">
                        <span aria-hidden="true">🗓</span> Roster
                    </button>
                    <button type="button" class="btn-primary home-button" data-go="book">
                        <span aria-hidden="true">＋</span> Book a shift
                    </button>
                </div>`;

            const quickBar = document.createElement("div");
            quickBar.className = "quick-bar";

            ["myBookingsButton", "myHoursButton", "messagesButton", "refreshButton"]
                .map(id => document.getElementById(id))
                .filter(Boolean)
                .forEach(button => quickBar.appendChild(button));

            homeScreen.appendChild(quickBar);

            const rosterPanel = document.createElement("div");
            rosterPanel.id = "rosterPanel";

            const bookPanel = document.createElement("div");
            bookPanel.id = "bookPanel";

            bookingCard.before(homeScreen);
            homeScreen.after(rosterPanel);
            rosterPanel.after(bookPanel);

            // Roster screen: Timeline | 7 days. The booking list is in
            // Manager controls.
            listTab.hidden = true;

            const fourteenDayTab = document.createElement("button");
            fourteenDayTab.type = "button";
            fourteenDayTab.className = "view-tab";
            fourteenDayTab.textContent = "7 days";
            fourteenDayTab.id = "sevenDayTab";
            fourteenDayTab.title = "Opens the 7-day team roster";
            fourteenDayTab.addEventListener("click", () => {
                // tapToBook teams: the 7-day sheet opens on this page,
                // where a shift can be picked by tapping two hours.
                if (TEAM_FEATURES.has("tapToBook")) showTapSheet(true);
                else viewRosterButton.click();
            });
            viewSwitcher.appendChild(fourteenDayTab);

            const syncFourteenDay = () => {
                fourteenDayTab.disabled = viewRosterButton.disabled;
            };
            new MutationObserver(syncFourteenDay)
                .observe(viewRosterButton, { attributes: true, attributeFilter: ["disabled"] });
            syncFourteenDay();

            rosterPanel.append(viewSwitcher, timelineSection);

            // Book a shift screen: the booking card, without the 7-day
            // button (now a Roster view) and the repeated heading.
            viewRosterButton.hidden = true;
            bookingCard.querySelector(".card-title").hidden = true;
            bookPanel.appendChild(bookingCard);

            // "Roster sent up until …" in its own space above the form.
            const sentBox = bookingCard.querySelector(".roster-submission-manager");
            sentBox.classList.add("sent-notice");
            bookPanel.prepend(sentBox);

            // The PDF view's Mark as sent sets the cut-off, so only Reset
            // is kept here, for a cut-off marked by mistake. Signed-in
            // (Supabase) rosters have no Mark as sent, so they keep
            // Edit sent cut-off (owner, 23 Nov 2026; roster guide 13).
            if (!ROSTER_BACKEND) {
                document.getElementById("editRosterSentUntilButton").hidden = true;
            }

            const managerHelp = managerPanel.querySelector(
                ".manager-controls-content > .field-help"
            );

            if (managerHelp) {
                managerHelp.innerHTML =
                    "Print the 7-day roster for Country Rostering from the PDF " +
                    "view, then use its <strong>Mark as sent</strong> button to " +
                    "move the hard-copy cut-off to the end of those 7 days. Use " +
                    "<strong>Reset sent status</strong> only if a cut-off was " +
                    "marked by mistake. Changes need the roster manager password.";
            }

            // Manager controls at the bottom of Home.
            const managerSection = document.createElement("section");
            managerSection.className = "card manager-section";
            managerSection.appendChild(managerPanel);
            homeScreen.appendChild(managerSection);

            // Booking list: a button in Manager controls shows or hides it.
            const bookingListButton = document.createElement("button");
            bookingListButton.id = "bookingListButton";
            bookingListButton.type = "button";
            bookingListButton.className = "btn-secondary";
            bookingListButton.textContent = "Booking list";
            bookingListButton.setAttribute("aria-expanded", "false");
            bookingListButton.setAttribute("aria-controls", "listSection");
            bookingListButton.addEventListener("click", () => {
                const show = !listSection.classList.contains("active");

                listSection.classList.toggle("active", show);
                bookingListButton.setAttribute("aria-expanded", String(show));
                bookingListButton.textContent =
                    show ? "Hide booking list" : "Booking list";

                if (show) {
                    renderBookingTable();
                    listSection.scrollIntoView({ behavior: "smooth", block: "start" });
                }
            });

            document.getElementById("resetRosterSentButton")
                .before(bookingListButton);

            listSection.classList.add("manager-booking-list");
            managerPanel.querySelector(".manager-controls-content")
                .appendChild(listSection);

            container.querySelectorAll("[data-go]").forEach(button => {
                button.addEventListener("click", () => goToScreen(button.dataset.go));
            });

            // The phone's back button moves between the screens.
            window.addEventListener("popstate", () => {
                showSection(screenFromHash());
            });

            // The 7-day window's Book a shift button comes back here.
            window.dsyRosterShowBook = () => goToScreen("book");

            // Always start on Home, unless the address asks for a screen
            // (the 7-day window's fallback uses #book).
            showSection(screenFromHash());
        }

        /*
         * Tap to book (feature "tapToBook", Summer Bay first, 2 Dec 2026).
         * One Roster screen: Timeline and 7 days are both tappable. The
         * first tap is the first hour worked, the second tap the last
         * hour worked. The Book a shift form then slides up over the
         * roster, filled in, so level, flexibility, "Booking for" and
         * every rule and warning stay exactly as they are (the database
         * checks them all again). "Book by form" opens the same panel
         * empty. Home has one Roster button; #book opens the panel.
         * The pop-up (print and PDF) is "Printable roster" on 7 days.
         */
        // State for tap to book is declared with the other page state
        // near the top (it must exist before initialise()).

        function setupTapSheet() {
            const rosterPanel = document.getElementById("rosterPanel");
            const bookPanel = document.getElementById("bookPanel");
            const viewSwitcher = timelineTab.closest(".view-switcher");

            document.body.classList.add("tap-to-book");

            // Home: two buttons (owner, 3 Dec 2026). "View to Book" opens
            // the tappable roster; "Book a Shift" opens the booking form
            // (the panel over the roster, via #book).
            const homeRoster = document.querySelector('.home-main [data-go="roster"]');
            const homeBook = document.querySelector('.home-main [data-go="book"]');
            if (homeRoster) {
                homeRoster.innerHTML =
                    '<span aria-hidden="true">🗓</span> View to Book';
            }
            if (homeBook) {
                homeBook.innerHTML =
                    '<span aria-hidden="true">＋</span> Book a Shift';
            }

            // Hint bar above both views.
            const hintBar = document.createElement("div");
            hintBar.id = "tapHintBar";
            hintBar.className = "tap-hint-bar";
            hintBar.innerHTML = `
                <p id="tapPickHint" aria-live="polite"></p>
                <div class="tap-hint-buttons">
                    <button id="tapClearButton" type="button" class="btn-secondary" hidden>
                        Clear</button>
                    <button id="tapFormButton" type="button" class="btn-secondary">
                        Book by form</button>
                </div>`;
            viewSwitcher.after(hintBar);

            // 7-day sheet, shown by the 7 days tab.
            tapSheetSection = document.createElement("section");
            tapSheetSection.id = "tapSheetSection";
            tapSheetSection.className = "tap-sheet";
            tapSheetSection.hidden = true;
            tapSheetSection.innerHTML = `
                <div class="tap-sheet-actions">
                    <button id="tapPrevButton" type="button" class="btn-secondary">
                        ← Previous 7 days</button>
                    <button id="tapNextButton" type="button" class="btn-secondary">
                        Next 7 days →</button>
                    <button id="tapPrintButton" type="button" class="btn-secondary">
                        Printable roster</button>
                </div>
                <div class="tap-sheet-wrap">
                    <table id="tapSheetTable" class="tap-sheet-table"></table>
                </div>`;
            rosterPanel.appendChild(tapSheetSection);

            // The booking form becomes a panel that slides up.
            const backdrop = document.createElement("div");
            backdrop.id = "bookSheetBackdrop";
            backdrop.className = "book-sheet-backdrop";
            backdrop.hidden = true;
            backdrop.addEventListener("click", () => closeBookSheet());
            document.body.appendChild(backdrop);

            bookPanel.classList.add("book-sheet");
            bookPanel.setAttribute("role", "dialog");
            bookPanel.setAttribute("aria-modal", "true");
            bookPanel.setAttribute("aria-labelledby", "bookSheetTitle");
            const sheetHead = document.createElement("div");
            sheetHead.className = "book-sheet-head";
            sheetHead.innerHTML = `
                <h2 id="bookSheetTitle">Book a shift</h2>
                <button id="bookSheetClose" type="button" class="btn-secondary">Close</button>`;
            bookPanel.prepend(sheetHead);
            document.getElementById("bookSheetClose")
                .addEventListener("click", () => closeBookSheet());
            document.body.appendChild(bookPanel);
            bookPanel.hidden = true;

            document.addEventListener("keydown", event => {
                if (event.key === "Escape" && !bookPanel.hidden) closeBookSheet();
            });

            timelineTab.addEventListener("click", () => showTapSheet(false));

            document.getElementById("tapPrevButton")
                .addEventListener("click", () => moveTapWeek(-1));
            document.getElementById("tapNextButton")
                .addEventListener("click", () => moveTapWeek(1));
            document.getElementById("tapPrintButton")
                .addEventListener("click", openRosterView);
            document.getElementById("tapClearButton")
                .addEventListener("click", clearTapSelection);
            document.getElementById("tapFormButton")
                .addEventListener("click", () => {
                    clearTapSelection();
                    // An empty form: today, no times.
                    bookingDateInput.value = formatDateKey(new Date());
                    startTimeSelect.value = "";
                    startTimeSelect.dispatchEvent(new Event("change", { bubbles: true }));
                    openBookSheet();
                });

            // Taps on an hour in either view.
            const onTap = selector => event => {
                const target = event.target.closest(selector);
                if (target) handleTapCell(new Date(Number(target.dataset.time)));
            };
            document.getElementById("tapSheetTable")
                .addEventListener("click", onTap("td[data-time]"));
            calendarElement.addEventListener("click", onTap(".timeline-row[data-time]"));

            updateTapHint();

            // Set up after the screens: show the screen again so #book
            // opens the panel.
            showSection(screenFromHash());
        }

        function openBookSheet() {
            if (!tapSheetSection) return;
            const bookPanel = document.getElementById("bookPanel");
            bookPanel.hidden = false;
            document.getElementById("bookSheetBackdrop").hidden = false;
            document.body.classList.add("book-sheet-open");
            bookPanel.scrollTop = 0;
            document.getElementById("bookSheetClose").focus({ preventScroll: true });
        }

        function closeBookSheet({ keepSelection = false } = {}) {
            const bookPanel = document.getElementById("bookPanel");
            if (!tapSheetSection || !bookPanel || bookPanel.hidden) return;

            bookPanel.hidden = true;
            document.getElementById("bookSheetBackdrop").hidden = true;
            document.body.classList.remove("book-sheet-open");

            if (!keepSelection) clearTapSelection();

            // Opened from #book (the 7-day window's Book a shift button):
            // stay on the Roster screen.
            if (location.hash === "#book") {
                if (tapSheetReturnHome) {
                    tapSheetReturnHome = false;
                    goToScreen("home");
                    return;
                }

                history.replaceState(
                    { dsyScreen: true },
                    "",
                    location.pathname + location.search + "#roster"
                );
            }
        }

        function showTapSheet(show) {
            if (!tapSheetSection) return;

            tapSheetSection.hidden = !show;
            timelineSection.classList.toggle("hidden", show);
            timelineTab.classList.toggle("active", !show);
            document.getElementById("sevenDayTab")
                ?.classList.toggle("active", show);

            renderTapSheet();
        }

        function moveTapWeek(step) {
            tapWeekOffset = Math.min(
                TAP_MAX_WEEKS_AHEAD,
                Math.max(0, tapWeekOffset + step)
            );
            renderTapSheet();
        }

        // Hours from the first picked hour to the last, counting both.
        function tapShiftHours(first, last) {
            let hours = 1;
            let cursor = new Date(first);

            while (cursor < last && hours <= MAX_SHIFT_HOURS + 1) {
                cursor = addHours(cursor, 1);
                hours++;
            }

            return hours;
        }

        function clearTapSelection() {
            tapStart = null;
            tapEnd = null;
            applyTapHighlight();
            updateTapHint();
        }

        function handleTapCell(hour) {
            if (hour < startOfCurrentHour(new Date())) {
                showToast("That hour has already passed.");
                return;
            }

            if (!tapStart || tapEnd) {
                tapStart = hour;
                tapEnd = null;
            } else if (hour < tapStart) {
                // Tapped before the start: that becomes the new start.
                tapStart = hour;
            } else if (tapShiftHours(tapStart, hour) > MAX_SHIFT_HOURS) {
                showToast(`A shift can be ${MAX_SHIFT_HOURS} hours at most.`);
                return;
            } else {
                tapEnd = hour;
            }

            applyTapHighlight();
            updateTapHint();

            if (tapEnd) fillBookingFormFromTap();
        }

        function formatTapMoment(date) {
            return new Intl.DateTimeFormat("en-AU", {
                weekday: "short",
                day: "numeric",
                month: "short"
            }).format(date) + " " + formatHour(date.getHours());
        }

        function updateTapHint() {
            const hint = document.getElementById("tapPickHint");
            if (!hint) return;

            document.getElementById("tapClearButton").hidden = !tapStart;

            if (!tapStart) {
                hint.textContent =
                    "To book: tap the first hour you will work, then the last hour.";
            } else if (!tapEnd) {
                hint.textContent =
                    `Start ${formatTapMoment(tapStart)}. Now tap the last hour ` +
                    "you will work (the same hour again for 1 hour).";
            } else {
                const hours = tapShiftHours(tapStart, tapEnd);
                hint.textContent =
                    `${formatTapMoment(tapStart)} to ` +
                    `${formatTapMoment(addHours(tapEnd, 1))} · ` +
                    `${hours} ${hours === 1 ? "hour" : "hours"}`;
            }
        }

        // Picked hours in both views, without rebuilding them.
        function applyTapHighlight() {
            const panel = document.getElementById("rosterPanel");
            if (!panel) return;

            const last = tapEnd || tapStart;

            panel.querySelectorAll("[data-time]").forEach(element => {
                const time = Number(element.dataset.time);
                const picked = Boolean(tapStart) &&
                    time >= tapStart.getTime() && time <= last.getTime();

                element.classList.toggle("picked", picked);
                element.classList.toggle(
                    "picked-start", picked && time === tapStart.getTime());
                element.classList.toggle(
                    "picked-end", picked && time === last.getTime());
            });

            // Open the timeline day that holds the start, so it shows.
            if (tapStart && !tapEnd) {
                const row = calendarElement.querySelector(
                    `.timeline-row[data-time="${tapStart.getTime()}"]`);
                const day = row?.closest(".day");
                if (day && !day.classList.contains("open")) {
                    day.classList.add("open");
                    day.querySelector(".day-heading")
                        ?.setAttribute("aria-expanded", "true");
                }
            }
        }

        function fillBookingFormFromTap() {
            const hours = tapShiftHours(tapStart, tapEnd);
            const fire = element =>
                element.dispatchEvent(new Event("change", { bubbles: true }));

            bookingDateInput.value = formatDateKey(tapStart);
            fire(bookingDateInput);

            startTimeSelect.value = String(tapStart.getHours());
            fire(startTimeSelect);

            finishTimeSelect.value = String(hours);
            fire(finishTimeSelect);

            openBookSheet();
        }

        // After a booking is saved from the panel.
        function afterTapBookingSaved() {
            closeBookSheet();
        }

        // Same order as the printable roster: operational crew by level,
        // a recruit in the third place.
        function tapCrewSlots(bookings) {
            const levelOf = booking =>
                String(booking.clinicalLevel || "").trim().toUpperCase();
            const priority = { PARA: 0, AO: 0, AR: 1, AA: 2 };
            const recruit = bookings.find(booking => levelOf(booking) === "REC");
            const slots = bookings
                .map((booking, index) => ({ booking, index }))
                .filter(item => levelOf(item.booking) !== "REC")
                .sort((first, second) =>
                    (priority[levelOf(first.booking)] ?? 3) -
                    (priority[levelOf(second.booking)] ?? 3) ||
                    first.index - second.index)
                .map(item => item.booking)
                .slice(0, MAX_CREW);

            while (slots.length < MAX_CREW) slots.push(null);
            if (recruit) slots[MAX_CREW - 1] = recruit;

            return slots;
        }

        /*
         * The 7-day sheet, laid out like the printable roster: per day
         * Crew / level, Flex and Op columns, three crew rows an hour,
         * day and night shading, Op colours. Every cell of an hour is
         * tappable (data-time).
         */
        function renderTapSheet() {
            if (!tapSheetSection || tapSheetSection.hidden) return;

            const table = document.getElementById("tapSheetTable");
            document.getElementById("tapPrevButton").disabled = tapWeekOffset === 0;
            document.getElementById("tapNextButton").disabled =
                tapWeekOffset >= TAP_MAX_WEEKS_AHEAD;

            if (!hasLoadedBookings) {
                table.innerHTML =
                    '<tbody><tr><td class="empty-state">' +
                    "Roster not loaded yet. Please wait or refresh." +
                    "</td></tr></tbody>";
                return;
            }

            const firstDay = addDays(startOfRosterDay(new Date()), tapWeekOffset * 7);
            const days = Array.from({ length: 7 }, (_, index) => addDays(firstDay, index));
            const nowHour = startOfCurrentHour(new Date());
            const me = normaliseName(currentUser);
            const headFormat = new Intl.DateTimeFormat("en-AU", {
                weekday: "short",
                day: "numeric",
                month: "short"
            });

            let html =
                '<thead><tr><th class="time-col" rowspan="2">Time</th>' +
                days.map(day =>
                    `<th class="day-header" colspan="3">${escapeHtml(headFormat.format(day))}</th>`
                ).join("") +
                "</tr><tr>" +
                days.map(() =>
                    '<th class="crew-header">Crew / level</th>' +
                    '<th class="restriction-header">Flex</th>' +
                    '<th class="operational-header">Op</th>'
                ).join("") +
                "</tr></thead><tbody>";

            for (let rosterHour = 0; rosterHour < HOURS_PER_DAY; rosterHour++) {
                const absoluteHour = ROSTER_START_HOUR + rosterHour;
                const displayHour = absoluteHour % HOURS_PER_DAY;

                const hours = days.map(day => {
                    const hourStart = new Date(day);
                    hourStart.setHours(absoluteHour, 0, 0, 0);
                    const bookings = getBookingsForHour(hourStart);

                    return {
                        hourStart,
                        bookings,
                        slots: tapCrewSlots(bookings),
                        operational: getOperationalStatus(bookings, OPERATIONAL_RULES),
                        past: hourStart < nowHour
                    };
                });

                for (let slot = 0; slot < MAX_CREW; slot++) {
                    html += `<tr class="${displayHour >= 8 && displayHour <= 17 ? "day-shift" : "night-shift"}` +
                        `${slot === 0 ? " hour-start" : ""}">`;

                    if (slot === 0) {
                        html += `<td class="time-col" rowspan="${MAX_CREW}">${formatHour(displayHour)}</td>`;
                    }

                    hours.forEach(({ hourStart, bookings, slots, operational, past }) => {
                        const booking = slots[slot];
                        const level = String(booking?.clinicalLevel || "").trim().toUpperCase();
                        const cellData =
                            ` data-time="${hourStart.getTime()}" data-slot="${slot}"`;
                        const pastClass = past ? " past" : "";

                        let crewText = "";
                        let flexText = "";

                        if (booking) {
                            crewText = `${booking.user} (${level === "REC" ? "REC observer" : booking.clinicalLevel || "?"})`;
                            const code = String(booking.restriction || "").trim().toUpperCase() || "N";
                            flexText = ["N", "A", "B", "C", "Z"].includes(code) ? code : "Legacy: " + code;
                        }

                        const mine = booking && me && normaliseName(booking.user) === me;

                        html += `<td class="crew-name${level === "REC" ? " recruit-name" : ""}` +
                            `${mine ? " mine" : ""}${pastClass}"${cellData}>${escapeHtml(crewText)}</td>` +
                            `<td class="restriction${pastClass}"${cellData}>${escapeHtml(flexText)}</td>`;

                        if (slot === 0) {
                            const code = String(operational.code || "").trim().toUpperCase();
                            html += `<td class="operational${operational.review ? " review" : ""}${pastClass}"` +
                                ` rowspan="${MAX_CREW}" data-op="${escapeHtml(code)}"${cellData}` +
                                ` title="${escapeHtml(operational.reason || "")}">` +
                                `${escapeHtml(operational.code || "—")}</td>`;
                        }
                    });

                    html += "</tr>";
                }
            }

            table.innerHTML = html + "</tbody>";
            applyTapHighlight();
        }

        function screenFromHash() {
            return location.hash === "#roster" || location.hash === "#book"
                ? location.hash.slice(1)
                : "home";
        }

        /*
         * Go to a screen and add it to the browser history, so the phone's
         * back button returns to Home. "← Home" goes back the same way.
         * With replace, the current history entry is swapped instead.
         */
        function goToScreen(name, { replace = false } = {}) {
            if (!TEAM_FEATURES.has("sectionLayout")) return;

            const current = screenFromHash();
            if (name === current) return showSection(name);

            const base = location.pathname + location.search;

            if (name === "home") {
                if (history.state && history.state.dsyScreen) {
                    history.back();
                    return;
                }

                history.replaceState(null, "", base);
            } else if (replace || current !== "home") {
                history.replaceState({ dsyScreen: true }, "", base + "#" + name);
            } else {
                history.pushState({ dsyScreen: true }, "", base + "#" + name);
            }

            showSection(name);
        }

        function showSection(name) {
            if (!TEAM_FEATURES.has("sectionLayout")) return;

            // Tap to book: Book a shift is a panel over the Roster screen.
            const bookSheet = TEAM_FEATURES.has("tapToBook");
            const openSheet = bookSheet && name === "book";
            if (openSheet) {
                name = "roster";
                tapSheetReturnHome =
                    !document.getElementById("homeScreen").hidden;
            }
            if (bookSheet && name === "home") closeBookSheet();

            const titles = { roster: "Roster", book: "Book a shift" };

            document.querySelector(".container > header").hidden = name !== "home";
            document.getElementById("screenBar").hidden = name === "home";
            document.getElementById("screenTitle").textContent = titles[name] || "";
            document.getElementById("homeScreen").hidden = name !== "home";
            document.getElementById("rosterPanel").hidden = name !== "roster";
            if (!bookSheet) {
                document.getElementById("bookPanel").hidden = name !== "book";
            }

            window.scrollTo(0, 0);

            if (openSheet) openBookSheet();
        }

        function openBookingsModal() {
            modalReturnFocus = document.activeElement;
            renderMyBookings();
            bookingsModal.classList.add("active");
            document.getElementById("closeModalButton").focus();
        }

        function closeBookingsModal() {
            bookingsModal.classList.remove("active");
            modalReturnFocus?.focus();
        }

        function renderMyBookings() {
            myBookingsList.innerHTML = "";

            if (!currentUser) {
                myBookingsList.innerHTML =
                    '<div class="empty-state">' +
                    'Enter your name to view your bookings.' +
                    '</div>';
                return;
            }

            if (!hasLoadedBookings && !displayingSavedRoster) {
                myBookingsList.innerHTML =
                    '<div class="empty-state">' +
                    'Refresh the roster to load your bookings.' +
                    '</div>';
                return;
            }

            const now = new Date();

            const userEvents = events
                .filter(event =>
                    normaliseName(event.user) === normaliseName(currentUser) &&
                    new Date(event.end) > now
                )
                .sort((a, b) => new Date(a.start) - new Date(b.start));

            if (!userEvents.length) {
                myBookingsList.innerHTML =
                    `<div class="empty-state">No upcoming bookings found for ` +
                    `${escapeHtml(currentUser)}.</div>`;
                return;
            }

            userEvents.forEach(event => {
                const item = document.createElement("div");
                item.className = "shift-item";

                const information = document.createElement("div");

                const levelLabel = event.clinicalLevel === "REC"
                    ? "REC — Observer"
                    : event.clinicalLevel || "Level unknown";

                information.innerHTML = `
                    <div class="shift-time">
                        ${escapeHtml(formatDateTime(new Date(event.start)))}
                        to ${escapeHtml(formatDateTime(new Date(event.end)))}
                    </div>
                    <div class="shift-detail">
                        ${escapeHtml(TEAM_NAME)} ·
                        ${escapeHtml(levelLabel)} ·
                        Flex ${escapeHtml(flexibilityLabel(event))} ·
                        Op ${escapeHtml(getBookingOperationalSummary(event))}
                    </div>
                `;

                const deleteButton = document.createElement("button");
                deleteButton.className = "btn-danger btn-small";
                deleteButton.type = "button";
                deleteButton.textContent = "Cancel";
                deleteButton.dataset.cancelId = event.id;

                deleteButton.disabled =
                    isLoading || !hasLoadedBookings || !submissionStatusLoaded;

                deleteButton.addEventListener(
                    "click",
                    () => cancelShift(event.id)
                );

                if (TEAM_FEATURES.has("editBooking")) {
                    const editButton = document.createElement("button");
                    editButton.className = "btn-secondary btn-small";
                    editButton.type = "button";
                    editButton.textContent = "Edit";
                    editButton.dataset.editId = event.id;
                    editButton.disabled = deleteButton.disabled;

                    editButton.addEventListener(
                        "click",
                        () => openShiftEditor(event, item)
                    );

                    const calendarButton = document.createElement("button");
                    calendarButton.className = "btn-secondary btn-small";
                    calendarButton.type = "button";
                    calendarButton.textContent = "📅 Add to calendar";
                    calendarButton.addEventListener(
                        "click",
                        () => downloadShiftCalendarFile(event)
                    );

                    const actions = document.createElement("div");
                    actions.className = "shift-actions";
                    actions.append(calendarButton, editButton, deleteButton);

                    item.append(information, actions);
                } else {
                    item.append(information, deleteButton);
                }

                myBookingsList.appendChild(item);
            });
        }

        function switchView(view) {
            const showList = view === "list";

            timelineSection.classList.toggle("hidden", showList);
            listSection.classList.toggle("active", showList);
            timelineTab.classList.toggle("active", !showList);
            listTab.classList.toggle("active", showList);

            if (showList) renderBookingTable();
        }

        function toggleAllDays(open) {
            document.querySelectorAll(".day").forEach(day => {
                day.classList.toggle("open", open);

                day.querySelector(".day-heading")
                    ?.setAttribute("aria-expanded", String(open));
            });
        }

        /*
         * Existing CSV helper retained without adding an export button.
         */
        function exportBookingListCSV() {
            if (!hasLoadedBookings) {
                showToast("Please refresh the roster first.");
                return;
            }

            const today = startOfDay(new Date());
            const days = [];

            for (let i = 0; i < DAYS_TO_SHOW + 2; i++) {
                days.push(addDays(today, i));
            }

            const headerRow = [TEAM_NAME];

            days.forEach(day => {
                headerRow.push(formatDayHeading(day));
                headerRow.push(
                    "Clinical level",
                    "Flexibility",
                    "Operational"
                );
            });

            const rows = [headerRow];

            for (let hour = 0; hour < HOURS_PER_DAY; hour++) {
                for (let crewSlot = 0; crewSlot < MAX_CREW; crewSlot++) {
                    const dataRow = [
                        crewSlot === 0 ? formatHour(hour) : ""
                    ];

                    days.forEach(day => {
                        const hourStart = new Date(day);
                        hourStart.setHours(hour, 0, 0, 0);

                        const bookings = getBookingsForHour(hourStart);
                        const booking = bookings[crewSlot];

                        const operational = getOperationalStatus(
                            bookings,
                            OPERATIONAL_RULES
                        );

                        dataRow.push(
                            booking?.user || "",
                            booking?.clinicalLevel || "",
                            booking ? flexibilityLabel(booking) : "",
                            crewSlot === 0
                                ? operational.code || "None"
                                : ""
                        );
                    });

                    rows.push(dataRow);
                }
            }

            downloadCSV(
                rows,
                `${TEAM_NAME}_Crew_Bookings_${formatDateKey(new Date())}.csv`
            );

            showToast("Booking CSV downloaded.");
        }

        function downloadCSV(rows, filename) {
            const csv = rows
                .map(row => row.map(csvEscape).join(","))
                .join("\r\n");

            const blob = new Blob(["\uFEFF" + csv], {
                type: "text/csv;charset=utf-8;"
            });

            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");

            link.href = url;
            link.download = filename;
            document.body.appendChild(link);
            link.click();
            link.remove();

            setTimeout(() => URL.revokeObjectURL(url), 1000);
        }

        function csvEscape(value) {
            let text = String(value ?? "");

            // Prevent user-entered spreadsheet formulas.
            if (/^[\s]*[=+\-@]/.test(text)) {
                text = "'" + text;
            }

            return '"' + text.replace(/"/g, '""') + '"';
        }

        function openRosterView() {
            if (!hasLoadedBookings || isLoading) {
                showToast("Please wait for the roster to load.");
                return;
            }

            const rosterWindow = window.open(
                "",
                "rosterView",
                "width=1400,height=900"
            );

            if (!rosterWindow) {
                showToast("Please allow pop-ups to view the roster.");
                return;
            }

            rosterWindow.document.open();
            rosterWindow.document.write(buildRosterHTML());
            rosterWindow.document.close();
        }

        /*
         * Escape JSON before inserting it into the printable window script.
         */
        function serialiseForInlineScript(value) {
            return JSON.stringify(value)
                .replace(/</g, "\\u003c")
                .replace(/>/g, "\\u003e")
                .replace(/&/g, "\\u0026")
                .replace(/\u2028/g, "\\u2028")
                .replace(/\u2029/g, "\\u2029");
        }

        function buildRosterHTML() {
            const today = startOfDay(new Date());
            const initialStartDate = formatDateKey(today);
            const initialEndDate = formatDateKey(addDays(today, 6));

            const snapshot = {
                events,
                hoursPerDay: HOURS_PER_DAY,
                maxCrew: MAX_CREW,
                operationalRules: OPERATIONAL_RULES,
                simpleControls: TEAM_FEATURES.has("sectionLayout"),
                pageUrl: location.href.split("#")[0],
                generatedAt: new Date().toISOString()
            };

            return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, user-scalable=yes, maximum-scale=5">
    <title>${escapeHtml(TEAM_NAME)} Crew Roster</title>

    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            background: #f5f5f5;
            padding: 2rem 1rem;
            color: #333;
        }

        .container {
            max-width: 1400px;
            margin: 0 auto;
            background: white;
            padding: 2rem;
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }

        .header {
            margin-bottom: 2rem;
            border-bottom: 3px solid #1f5b43;
            padding-bottom: 1rem;
        }

        .header h1 {
            font-size: 2rem;
            color: #174a36;
            margin-bottom: 0.5rem;
        }

        .header p {
            color: #666;
            font-size: 0.95rem;
            margin-top: 0.3rem;
        }

        .controls {
            display: flex;
            flex-wrap: wrap;
            align-items: end;
            gap: 0.75rem;
            margin-bottom: 1.5rem;
        }

        .date-field {
            display: flex;
            flex-direction: column;
            gap: 0.3rem;
            color: #4b5563;
            font-size: 0.78rem;
            font-weight: 700;
        }

        .date-field input {
            min-height: 42px;
            padding: 0.55rem 0.7rem;
            border: 1px solid #d1d5db;
            border-radius: 6px;
            color: #333;
            background: white;
        }

        .btn {
            min-height: 42px;
            padding: 0.75rem 1rem;
            border: none;
            border-radius: 6px;
            font-size: 0.9rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s ease;
        }

        .btn-primary { background: #1f5b43; color: white; }
        .btn-primary:hover { background: #174a36; }
        .btn-secondary { background: #e5e7eb; color: #333; }
        .btn-secondary:hover { background: #d1d5db; }

        .roster-wrapper {
            overflow: auto;
            max-height: 70vh;
            border: 1px solid #e5e7eb;
            border-radius: 8px;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            font-size: 0.9rem;
        }

        thead {
            background: #f3f4f6;
            position: sticky;
            top: 0;
            z-index: 20;
        }

        th {
            padding: 0.75rem;
            text-align: left;
            font-weight: 700;
            color: #374151;
            border-bottom: 2px solid #d1d5db;
            white-space: nowrap;
            background: #f3f4f6;
        }

        th.time-col {
            width: 60px;
            position: sticky;
            left: 0;
            z-index: 25;
            vertical-align: middle;
        }

        td {
            padding: 0.4rem 0.75rem;
            border-bottom: 1px solid #e5e7eb;
            border-right: 1px solid #e5e7eb;
            height: 24px;
        }

        td.time-col {
            font-weight: 700;
            background: #fafafa;
            position: sticky;
            left: 0;
            z-index: 5;
            width: 60px;
            vertical-align: top;
        }

        td.crew-name {
            background: #f9fafb;
            font-weight: 500;
            color: #174a36;
            min-width: 140px;
        }

        td.crew-name:empty::after {
            content: "—";
            color: #d1d5db;
        }

        td.crew-name.recruit-name {
            color: #dc2626;
            font-weight: 700;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
        }

        td.restriction,
        td.operational {
            background: #fafafa;
            color: #64748b;
            font-size: 0.85rem;
            min-width: 40px;
            text-align: center;
        }

        td.operational {
            vertical-align: middle;
            font-weight: 700;
        }

        td.operational.review { color: #92400e; }

        /* Operational column only — does not affect the Flex column. */
        td.operational[data-op="NC"] { color: #ff0000; }
        td.operational[data-op="A"]  { color: #0080ff; }
        td.operational[data-op="B"]  { color: #00ffff; }
        td.operational[data-op="C"]  { color: #ffff00; }
        td.operational[data-op="D"]  { color: #ff00ff; }
        td.operational[data-op="E"]  { color: #ff8080; }
        td.operational[data-op="Z"]  { color: #808080; }
        td.operational[data-op="N"]  { color: #00ff00; }

        td.operational {
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
        }

        tr.day-shift td { background: #fff9db; }
        tr.night-shift td { background: #eef4f8; }

        tr.day-shift td.time-col { background: #fff3b0; }
        tr.night-shift td.time-col { background: #e3edf4; }

        tr.hour-start td { border-top: 2px solid #9ca3af; }

        .day-header {
            background: #dbeafe;
            font-weight: 700;
            color: #0284c7;
            text-align: center;
            padding: 0.5rem 0.75rem;
        }

        .crew-header {
            background: #dbeafe;
            font-weight: 600;
            color: #0284c7;
            text-align: center;
            font-size: 0.8rem;
            padding: 0.5rem 0.75rem;
        }

        .restriction-header,
        .operational-header {
            background: #fef3c7;
            font-weight: 600;
            color: #92400e;
            text-align: center;
            font-size: 0.8rem;
            padding: 0.5rem 0.3rem;
        }

        .info-box {
            background: #eff6ff;
            border-left: 4px solid #0284c7;
            padding: 0.8rem 1rem;
            margin-bottom: 1.5rem;
            border-radius: 4px;
            font-size: 0.8rem;
            line-height: 1.5;
            color: #1e40af;
        }

        @media (max-width: 600px) {
            body {
                padding: 0.5rem;
                font-size: 0.85rem;
            }

            .container {
                width: 100%;
                padding: 0.75rem;
                border-radius: 6px;
            }

            .header {
                margin-bottom: 0.75rem;
                padding-bottom: 0.6rem;
            }

            .header h1 {
                font-size: 1.15rem;
                margin-bottom: 0.25rem;
            }

            .header p { font-size: 0.75rem; }

            .controls {
                position: sticky;
                top: 0;
                z-index: 30;
                gap: 0.4rem;
                margin: 0 -0.75rem 0.75rem;
                padding: 0.5rem 0.75rem;
                background: rgba(255, 255, 255, 0.96);
                border-bottom: 1px solid #e5e7eb;
            }

            .controls .btn {
                flex: 1 1 0;
                min-height: 38px;
                padding: 0.55rem 0.65rem;
                font-size: 0.78rem;
            }

            .roster-wrapper {
                width: 100%;
                max-height: calc(100dvh - 145px);
                -webkit-overflow-scrolling: touch;
            }

            table {
                min-width: 1100px;
                font-size: 0.8rem;
            }

            th { padding: 0.55rem 0.45rem; }

            td {
                height: 30px;
                padding: 0.35rem 0.45rem;
            }

            td.crew-name { min-width: 120px; }
        }

        @media print {
            @page {
                size: landscape;
                margin: 8mm;
            }

            body {
                background: white;
                padding: 0;
            }

            .container {
                box-shadow: none;
                padding: 0;
                max-width: 100%;
            }

            .controls { display: none; }

            thead {
                display: table-header-group;
                position: static;
            }

            th.time-col,
            td.time-col { position: static; }

            tr { break-inside: avoid; }

            th, td {
                padding: 0.2rem;
                font-size: 0.65rem;
            }

            td.crew-name {
                min-width: 0;
                overflow-wrap: anywhere;
            }

            td.restriction,
            td.operational {
                min-width: 0;
                font-size: 0.65rem;
            }

            .roster-wrapper {
                border: 1px solid #000;
                max-height: none;
                overflow: visible;
            }

            table { min-width: 0; }

            .info-box {
                font-size: 0.7rem;
                margin-bottom: 0.5rem;
            }
        }

        .manager-controls-panel > summary {
            display: list-item;
            list-style-position: inside;
        }
    </style>
</head>

<body>
    <div class="container">
        <div class="header">
            <h1>🗓 ${escapeHtml(TEAM_NAME)} Crew Roster</h1>
            <p id="rosterRangeText"></p>
            <p id="snapshotText"></p>
        </div>

        <div class="controls">
            <label class="date-field">
                From
                <input
                    id="rosterStartDate"
                    type="date"
                    value="${initialStartDate}"
                >
            </label>

            <label class="date-field">
                To
                <input
                    id="rosterEndDate"
                    type="date"
                    value="${initialEndDate}"
                >
            </label>

            <button
                id="applyDatesButton"
                class="btn btn-primary"
                type="button"
            >
                Show roster
            </button>

            <button
                id="nextFortnightButton"
                class="btn btn-secondary"
                type="button"
            >
                Next 7 days
            </button>

            <button
                id="printButton"
                class="btn btn-secondary"
                type="button"
            >
                🖨️ Print
            </button>

            <button
                id="closeButton"
                class="btn btn-secondary"
                type="button"
            >
                Close
            </button>
        </div>

        <div class="roster-wrapper">
            <table id="rosterTable">
                <thead>
                    <tr id="headerRow"></tr>
                </thead>
                <tbody id="rosterBody"></tbody>
            </table>
        </div>
    </div>

    <script>
        ${window.dsyAdelaideTime ? "(" + window.dsyAdelaideTime.toString() + ")(window);" : ""}
        (${initialiseRosterWindow.toString()})(
            ${serialiseForInlineScript(snapshot)},
            ${getOperationalStatus.toString()}
        );
    <\/script>
</body>
</html>`;
        }

        /*
         * This function runs in the printable roster window.
         * The operational calculation is passed from the main page,
         * ensuring REC/E/Z rules are identical in both views.
         */
        function initialiseRosterWindow(
            snapshot,
            calculateOperationalStatus
        ) {
            const events = snapshot.events;
            const HOURS_PER_DAY = snapshot.hoursPerDay;
            const MAX_CREW = snapshot.maxCrew;

            // Display allocation only. Never use these padded slots for
            // capacity checks or operational restriction calculations.
            function allocateCrewSlots(bookings) {
                const levelOf = booking =>
                    String(booking.clinicalLevel || "").trim().toUpperCase();

                const recruits = bookings.filter(booking =>
                    levelOf(booking) === "REC"
                );

                // Do not silently omit existing bookings that break the new rules.
                if (bookings.length > MAX_CREW || recruits.length > 1) {
                    throw new Error(
                        "This timeslot contains more than three people or more than " +
                        "one recruit. Review the existing bookings in the booking list."
                    );
                }

                const priority = {
                    PARA: 0,
                    AO: 0,
                    AR: 1,
                    AA: 2
                };

                const nonRecruits = bookings
                    .map((booking, originalIndex) => ({
                        booking,
                        originalIndex
                    }))
                    .filter(item => levelOf(item.booking) !== "REC")
                    .sort((first, second) => {
                        const firstRank = priority[levelOf(first.booking)] ?? 3;
                        const secondRank = priority[levelOf(second.booking)] ?? 3;

                        // Equal clinical priority retains the existing returned order.
                        return (
                            firstRank - secondRank ||
                            first.originalIndex - second.originalIndex
                        );
                    })
                    .map(item => item.booking);

                const slots = [null, null, null];

                nonRecruits.forEach((booking, index) => {
                    slots[index] = booking;
                });

                if (recruits.length === 1) {
                    slots[2] = recruits[0];
                }

                return slots;
            }

            function addHours(date, hours) {
                const result = new Date(date);
                result.setHours(result.getHours() + hours);
                return result;
            }

            function addDays(date, days) {
                const result = new Date(date);
                result.setDate(result.getDate() + days);
                return result;
            }

            function formatHour(hour) {
                return String(hour).padStart(2, "0") + ":00";
            }

            function formatDateForInput(date) {
                return date.getFullYear() + "-" +
                    String(date.getMonth() + 1).padStart(2, "0") + "-" +
                    String(date.getDate()).padStart(2, "0");
            }

            function parseDateInput(value) {
                if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
                    return null;
                }

                const parts = value.split("-").map(Number);

                const date = new Date(
                    parts[0],
                    parts[1] - 1,
                    parts[2]
                );

                return formatDateForInput(date) === value
                    ? date
                    : null;
            }

            function getBookingsForHour(hourStart) {
                const hourEnd = addHours(hourStart, 1);

                return events.filter(event =>
                    new Date(event.start) < hourEnd &&
                    new Date(event.end) > hourStart
                );
            }

            function getSelectedDates() {
                const startDate = parseDateInput(
                    document.getElementById("rosterStartDate").value
                );

                const endDate = parseDateInput(
                    document.getElementById("rosterEndDate").value
                );

                if (!startDate || !endDate) {
                    window.alert("Please select valid From and To dates.");
                    return null;
                }

                if (endDate < startDate) {
                    window.alert(
                        "The To date must be the same as or later than the From date."
                    );
                    return null;
                }

                return { startDate, endDate };
            }

            function buildRoster(startDate, endDate) {
                const days = [];
                let currentDate = new Date(startDate);

                while (currentDate <= endDate) {
                    if (days.length >= 62) {
                        window.alert(
                            "Please select no more than 62 days at a time."
                        );
                        return;
                    }

                    days.push(new Date(currentDate));
                    currentDate = addDays(currentDate, 1);
                }

                const headerRow =
                    document.getElementById("headerRow");
                const rosterBody =
                    document.getElementById("rosterBody");
                const thead =
                    document.querySelector("thead");

                headerRow.innerHTML = "";
                rosterBody.innerHTML = "";

                thead.querySelector(".sub-header-row")?.remove();

                const timeHeader = document.createElement("th");
                timeHeader.className = "time-col";
                timeHeader.textContent = "Time";
                timeHeader.rowSpan = 2;
                headerRow.appendChild(timeHeader);

                const subHeaderRow = document.createElement("tr");
                subHeaderRow.className = "sub-header-row";

                days.forEach(day => {
                    const dayHeader = document.createElement("th");
                    dayHeader.className = "day-header";
                    dayHeader.colSpan = 3;

                    dayHeader.textContent =
                        new Intl.DateTimeFormat("en-AU", {
                            weekday: "short",
                            day: "numeric",
                            month: "short"
                        }).format(day);

                    headerRow.appendChild(dayHeader);

                    const crewHeader = document.createElement("th");
                    crewHeader.className = "crew-header";
                    crewHeader.textContent = "Crew / level";

                    const flexibilityHeader =
                        document.createElement("th");

                    flexibilityHeader.className = "restriction-header";
                    flexibilityHeader.textContent = "Flex";

                    const operationalHeader =
                        document.createElement("th");

                    operationalHeader.className = "operational-header";
                    operationalHeader.textContent = "Op";

                    subHeaderRow.append(
                        crewHeader,
                        flexibilityHeader,
                        operationalHeader
                    );
                });

                thead.appendChild(subHeaderRow);

                for (
                    let rosterHour = 0;
                    rosterHour < HOURS_PER_DAY;
                    rosterHour++
                ) {
                    const absoluteHour = 8 + rosterHour;
                    const displayHour = absoluteHour % HOURS_PER_DAY;

                    let dayBookings;

                    try {
                        dayBookings = days.map(day => {
                            const hourStart = new Date(day);
                            hourStart.setHours(absoluteHour, 0, 0, 0);

                            const bookings = getBookingsForHour(hourStart);

                            try {
                                return {
                                    bookings,
                                    slots: allocateCrewSlots(bookings)
                                };
                            } catch (error) {
                                throw new Error(
                                    hourStart.toLocaleString("en-AU") +
                                    ": " + error.message
                                );
                            }
                        });
                    } catch (error) {
                        // Clear any partial roster rather than displaying an incomplete
                        // or misleading printout if legacy bookings break the new rules.
                        rosterBody.innerHTML = "";

                        const errorRow = document.createElement("tr");
                        const errorCell = document.createElement("td");

                        errorCell.colSpan = 1 + days.length * 3;
                        errorCell.textContent =
                            "Roster requires review. " + error.message;
                        errorCell.style.color = "#dc2626";
                        errorCell.style.fontWeight = "700";

                        errorRow.appendChild(errorCell);
                        rosterBody.appendChild(errorRow);

                        document.getElementById("rosterRangeText").textContent =
                            "Roster not displayed: resolve the conflicting bookings first.";

                        document.getElementById("snapshotText").textContent = "";

                        return;
                    }

                    for (
                        let crewSlot = 0;
                        crewSlot < MAX_CREW;
                        crewSlot++
                    ) {
                        const row = document.createElement("tr");

                        row.className =
                            (displayHour >= 8 && displayHour <= 17
                                ? "day-shift"
                                : "night-shift") +
                            (crewSlot === 0 ? " hour-start" : "");

                        if (crewSlot === 0) {
                            const timeCell = document.createElement("td");
                            timeCell.className = "time-col";
                            timeCell.rowSpan = MAX_CREW;
                            timeCell.textContent = formatHour(displayHour);
                            row.appendChild(timeCell);
                        }

                        dayBookings.forEach(({ bookings, slots }) => {
                            const booking = slots[crewSlot];

                            const crewCell = document.createElement("td");
                            crewCell.className = "crew-name";

                            if (
                                String(booking?.clinicalLevel || "")
                                    .trim()
                                    .toUpperCase() === "REC"
                            ) {
                                crewCell.classList.add("recruit-name");
                            }

                            if (booking) {
                                const levelLabel =
                                    booking.clinicalLevel === "REC"
                                        ? "REC observer"
                                        : booking.clinicalLevel || "?";

                                crewCell.textContent =
                                    booking.user + " (" + levelLabel + ")";
                            }

                            const flexibilityCell =
                                document.createElement("td");

                            flexibilityCell.className = "restriction";

                            if (booking) {
                                const code =
                                    String(booking.restriction || "")
                                        .trim()
                                        .toUpperCase() || "N";

                                flexibilityCell.textContent =
                                    ["N", "A", "B", "C", "Z"].includes(code)
                                        ? code
                                        : "Legacy: " + code;
                            }

                            row.append(crewCell, flexibilityCell);

                            if (crewSlot === 0) {
                                const operational =
                                    calculateOperationalStatus(
                                        bookings,
                                        snapshot.operationalRules
                                    );

                                const operationalCell =
                                    document.createElement("td");

                                operationalCell.className =
                                    "operational" +
                                    (operational.review ? " review" : "");

                                operationalCell.rowSpan = MAX_CREW;

                                operationalCell.textContent =
                                    operational.code || "—";

                                // Used exclusively by the Operational column's colour styling.
                                operationalCell.dataset.op =
                                    String(operational.code || "").trim().toUpperCase();

                                operationalCell.title = operational.reason;

                                row.appendChild(operationalCell);
                            }
                        });

                        rosterBody.appendChild(row);
                    }
                }

                const formatter = new Intl.DateTimeFormat("en-AU", {
                    weekday: "short",
                    day: "numeric",
                    month: "short",
                    year: "numeric"
                });

                document.getElementById("rosterRangeText").textContent =
                    "Roster from " + formatter.format(startDate) +
                    " 08:00 to " +
                    formatter.format(addDays(endDate, 1)) +
                    " 08:00.";

                document.getElementById("snapshotText").textContent =
                    "Snapshot generated " +
                    new Date(snapshot.generatedAt)
                        .toLocaleString("en-AU") +
                    ". Refresh the main page and reopen this window for updates.";
            }

            function showSelectedRoster() {
                const selectedDates = getSelectedDates();

                if (!selectedDates) return;

                buildRoster(
                    selectedDates.startDate,
                    selectedDates.endDate
                );
            }

            document.getElementById("applyDatesButton")
                .addEventListener("click", showSelectedRoster);

            document.getElementById("nextFortnightButton")
                .addEventListener("click", () => {
                    const selectedDates = getSelectedDates();

                    if (!selectedDates) return;

                    const nextStartDate =
                        addDays(selectedDates.endDate, 1);

                    const nextEndDate = addDays(nextStartDate, 6);

                    document.getElementById("rosterStartDate").value =
                        formatDateForInput(nextStartDate);

                    document.getElementById("rosterEndDate").value =
                        formatDateForInput(nextEndDate);

                    buildRoster(nextStartDate, nextEndDate);
                });

            document.getElementById("printButton")
                .addEventListener("click", () => window.print());

            document.getElementById("closeButton")
                .addEventListener("click", () => window.close());

            if (snapshot.simpleControls) {
                // Always the next 7 days from today: no date boxes,
                // Show roster or Print; Next 7 days and Close stay.
                document.querySelectorAll(".controls .date-field")
                    .forEach(field => { field.style.display = "none"; });

                ["applyDatesButton", "printButton"].forEach(id => {
                    document.getElementById(id).style.display = "none";
                });

                const nextButton =
                    document.getElementById("nextFortnightButton");

                // Book a shift: back to the roster page's booking tab.
                const bookButton = document.createElement("button");
                bookButton.type = "button";
                bookButton.className = "btn btn-primary";
                bookButton.textContent = "Book a shift";
                bookButton.addEventListener("click", () => {
                    const opener = window.opener;

                    if (
                        opener &&
                        !opener.closed &&
                        typeof opener.dsyRosterShowBook === "function"
                    ) {
                        opener.dsyRosterShowBook();
                        opener.focus();
                        window.close();
                    } else {
                        window.location.href = snapshot.pageUrl + "#book";
                    }
                });

                // Previous 7 days, beside Next 7 days.
                const previousButton = document.createElement("button");
                previousButton.type = "button";
                previousButton.className = "btn btn-secondary";
                previousButton.textContent = "Previous 7 days";
                previousButton.addEventListener("click", () => {
                    const selectedDates = getSelectedDates();

                    if (!selectedDates) return;

                    const previousStartDate =
                        addDays(selectedDates.startDate, -7);
                    const previousEndDate =
                        addDays(selectedDates.startDate, -1);

                    document.getElementById("rosterStartDate").value =
                        formatDateForInput(previousStartDate);

                    document.getElementById("rosterEndDate").value =
                        formatDateForInput(previousEndDate);

                    buildRoster(previousStartDate, previousEndDate);
                });

                const controls = nextButton.parentElement;
                controls.prepend(bookButton);
                nextButton.before(previousButton);

                const readOnlyNote = document.createElement("p");
                readOnlyNote.textContent =
                    "This roster is read only. To book a shift, tap Book a shift.";
                readOnlyNote.style.cssText =
                    "margin: -0.75rem 0 1rem; color: #5d6b63; font-size: 0.85rem;";
                controls.after(readOnlyNote);
            }

            showSelectedRoster();
        }

        /*
         * COUNTRY ROSTERING PDF VIEW
         *
         * Separate output for Country Rostering:
         * - 7 roster days wide, 08:00 to 08:00.
         * - No Flex columns.
         * - Op cells filled with their code colour (black/white text).
         * - Split into exactly two A4 landscape pages:
         *   Page 1: 08:00–19:59, Page 2: 20:00–07:59.
         *
         * Uses the same crew-slot ordering and operational calculation
         * as the existing roster view. Booking behaviour is unchanged.
         */
        function openCountryRosterView() {
            if (!hasLoadedBookings || isLoading) {
                showToast("Please wait for the roster to load.");
                return;
            }

            const rosterWindow = window.open(
                "",
                "countryRosterView",
                "width=1600,height=900"
            );

            if (!rosterWindow) {
                showToast(
                    "Please allow pop-ups to view the Country Rostering roster."
                );
                return;
            }

            rosterWindow.document.open();
            rosterWindow.document.write(buildCountryRosterHTML());
            rosterWindow.document.close();
        }

        function buildCountryRosterHTML() {
            // Roster-day based: before 08:00 the current roster day
            // started on the previous calendar date.
            const firstRosterDay = startOfRosterDay(new Date());
            const initialStartDate = formatDateKey(firstRosterDay);

            const snapshot = {
                // The document for Country Rostering shows full names and
                // ambulance IDs, not the names people choose for the roster.
                events: ROSTER_BACKEND
                    ? events.map(event => ({
                        ...event,
                        user: ROSTER_BACKEND.officialName(event.id) || event.user
                    }))
                    : events,
                teamName: TEAM_NAME,
                hoursPerDay: HOURS_PER_DAY,
                maxCrew: MAX_CREW,
                operationalRules: OPERATIONAL_RULES,
                rosterSentUntil:
                    submissionStatusLoaded && rosterSentUntil
                        ? rosterSentUntil.toISOString()
                        : null,
                apiUrl: APPS_SCRIPT_URL,
                supabase: ROSTER_BACKEND ? ROSTER_BACKEND.restInfo() : null,
                sentStorageKey: COUNTRY_ROSTER_SENT_STORAGE_KEY,
                showOnDateChange: TEAM_FEATURES.has("sectionLayout"),
                generatedAt: new Date().toISOString()
            };

            return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, user-scalable=yes, maximum-scale=5">
    <title>${escapeHtml(TEAM_NAME)} Country Rostering Roster</title>

    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
        }

        html {
            -webkit-text-size-adjust: 100%;
            text-size-adjust: 100%;
        }

        body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            background: #f5f5f5;
            padding: 2rem 1rem;
            color: #333;
        }

        .container {
            max-width: 1600px;
            margin: 0 auto;
            background: white;
            padding: 2rem;
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }

        .header {
            margin-bottom: 1.5rem;
            border-bottom: 3px solid #1f5b43;
            padding-bottom: 1rem;
        }

        .header h1 {
            font-size: 1.6rem;
            color: #174a36;
            margin-bottom: 0.4rem;
        }

        .header p {
            color: #666;
            font-size: 0.9rem;
            margin-top: 0.3rem;
        }

        .mark-sent-panel {
            display: grid;
            gap: 0.75rem;
            max-width: 34rem;
            margin: 0 0 1rem;
            padding: 1rem;
            border: 2px solid #1f5b43;
            border-radius: 8px;
            background: #eaf1ed;
        }

        .mark-sent-panel[hidden] {
            display: none;
        }

        .mark-sent-panel p {
            font-weight: 600;
        }

        .mark-sent-panel input {
            display: block;
            width: 100%;
            margin-top: 0.3rem;
            padding: 0.6rem;
            font-size: 1rem;
            border: 1px solid #cbd5e1;
            border-radius: 6px;
        }

        .mark-sent-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 0.75rem;
        }

        .sent-status {
            margin: -0.25rem 0 1rem;
            font-size: 0.9rem;
            color: #555;
        }

        .sent-status.ok {
            color: #174a36;
            font-weight: 600;
        }

        .sent-status.error {
            color: #b91c1c;
            font-weight: 600;
        }

        .controls {
            display: flex;
            flex-wrap: wrap;
            align-items: end;
            gap: 0.75rem;
            margin-bottom: 1rem;
        }

        .date-field {
            display: flex;
            flex-direction: column;
            gap: 0.3rem;
            color: #4b5563;
            font-size: 0.78rem;
            font-weight: 700;
        }

        .date-field input {
            min-height: 42px;
            padding: 0.55rem 0.7rem;
            border: 1px solid #d1d5db;
            border-radius: 6px;
            color: #333;
            background: white;
        }

        .btn {
            min-height: 42px;
            padding: 0.75rem 1rem;
            border: none;
            border-radius: 6px;
            font-size: 0.9rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s ease;
        }

        .btn-primary { background: #1f5b43; color: white; }
        .btn-primary:hover { background: #174a36; }
        .btn-secondary { background: #e5e7eb; color: #333; }
        .btn-secondary:hover { background: #d1d5db; }

        .print-help {
            background: #eff6ff;
            border-left: 4px solid #0284c7;
            padding: 0.8rem 1rem;
            margin-bottom: 1.5rem;
            border-radius: 4px;
            font-size: 0.8rem;
            line-height: 1.5;
            color: #1e40af;
        }

        .roster-page {
            margin-bottom: 1.5rem;
        }

        .page-caption {
            margin-bottom: 0.4rem;
            color: #374151;
            font-size: 0.85rem;
            font-weight: 700;
        }

        .roster-wrapper {
            overflow-x: auto;
            border: 1px solid #e5e7eb;
            border-radius: 8px;
        }

        table {
            width: 100%;
            min-width: 1100px;
            table-layout: fixed;
            border-collapse: collapse;
            font-size: 0.85rem;
        }

        col.col-time { width: 60px; }
        col.col-op { width: 44px; }

        th {
            padding: 0.5rem 0.4rem;
            text-align: center;
            font-weight: 700;
            color: #374151;
            border: 1px solid #d1d5db;
            white-space: nowrap;
            overflow: hidden;
            background: #f3f4f6;
        }

        th.time-col {
            vertical-align: middle;
        }

        td {
            padding: 0.3rem 0.5rem;
            border: 1px solid #e5e7eb;
            height: 24px;
        }

        td.time-col {
            font-weight: 700;
            text-align: center;
            vertical-align: top;
        }

        td.crew-name {
            font-weight: 500;
            color: #174a36;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        td.crew-name:empty::after {
            content: "—";
            color: #d1d5db;
        }

        td.crew-name.recruit-name {
            color: #dc2626;
            font-weight: 700;
        }

        tr.day-shift td { background: #fff9db; }
        tr.night-shift td { background: #eef4f8; }

        tr.day-shift td.time-col { background: #fff3b0; }
        tr.night-shift td.time-col { background: #e3edf4; }

        tr.hour-start td { border-top: 2px solid #9ca3af; }

        .day-header {
            background: #dbeafe;
            color: #0284c7;
        }

        .crew-header {
            background: #dbeafe;
            color: #0284c7;
            font-weight: 600;
            font-size: 0.8rem;
        }

        .operational-header {
            background: #fef3c7;
            color: #92400e;
            font-weight: 600;
            font-size: 0.8rem;
        }

        /*
         * Op cells: whole cell filled with the code colour.
         * Dark fills use white text; light fills use black text.
         */
        td.operational {
            padding: 0;
            text-align: center;
            vertical-align: middle;
            font-weight: 800;
            color: #000000;
        }

        td.operational[data-op="NC"] { background: #ff0000; color: #ffffff; }
        td.operational[data-op="A"]  { background: #0080ff; color: #ffffff; }
        td.operational[data-op="B"]  { background: #00ffff; color: #000000; }
        td.operational[data-op="C"]  { background: #ffff00; color: #000000; }
        td.operational[data-op="D"]  { background: #ff00ff; color: #ffffff; }
        td.operational[data-op="E"]  { background: #ff8080; color: #000000; }
        td.operational[data-op="Z"]  { background: #808080; color: #000000; }
        td.operational[data-op="N"]  { background: #00ff00; color: #000000; }
        td.operational[data-op="REVIEW"] { background: #fef3c7; color: #000000; }

        td.error-cell {
            height: auto;
            padding: 1rem;
            color: #dc2626;
            font-weight: 700;
            white-space: normal;
        }

        @media screen and (max-width: 600px) {
            body {
                padding: 0.5rem;
                font-size: 0.85rem;
            }

            .container {
                width: 100%;
                padding: 0.75rem;
                border-radius: 6px;
            }

            .header h1 { font-size: 1.15rem; }
            .header p { font-size: 0.75rem; }

            .controls .btn {
                flex: 1 1 0;
                min-height: 38px;
                padding: 0.55rem 0.65rem;
                font-size: 0.78rem;
            }

            .roster-wrapper {
                -webkit-overflow-scrolling: touch;
            }
        }

        @media print {
            @page {
                size: A4 landscape;
                margin: 5mm;
            }

            /*
             * Lay the printout out at the printable A4 landscape width
             * (297mm minus two 5mm margins), not the screen width, so
             * every phone and computer produces the same PDF.
             */
            html,
            body {
                width: 287mm;
                margin: 0;
            }

            body {
                background: #ffffff;
                padding: 0;
            }

            .container {
                max-width: none;
                margin: 0;
                padding: 0;
                border-radius: 0;
                box-shadow: none;

                /*
                 * Built-in print scale, equivalent to choosing 89% in the
                 * print dialog. Leave the dialog's scale at 100%.
                 * The width is set before the zoom, so it is divided by
                 * 0.89 to fill exactly 287mm once scaled.
                 */
                width: calc(287mm / 0.89);
                zoom: 0.89;
            }

            .controls,
            .sent-status,
            .mark-sent-panel,
            .print-help {
                display: none;
            }

            .header {
                margin: 0 0 1.5mm;
                padding: 0 0 1.5mm;
                border-bottom-width: 1px;
            }

            .header h1 {
                margin: 0;
                font-size: 11pt;
            }

            .header p {
                margin-top: 0.5mm;
                font-size: 7pt;
            }

            .roster-page {
                margin: 0;
            }

            /* Page 2 always starts on a new sheet, before an hourly block. */
            .roster-page.page-break {
                break-before: page;
                page-break-before: always;
            }

            .page-caption {
                margin-bottom: 1mm;
                font-size: 7pt;
            }

            .roster-wrapper {
                overflow: visible;
                border: 0;
                border-radius: 0;
            }

            table {
                min-width: 0;
                font-size: 6pt;
            }

            thead {
                display: table-header-group;
            }

            col.col-time { width: 11mm; }
            col.col-op { width: 7mm; }

            th {
                padding: 0.4mm 0.5mm;
                font-size: 6pt;
                line-height: 1.1;
                border: 0.2mm solid #6b7280;
            }

            tr {
                height: 4.3mm;
                break-inside: avoid;
                page-break-inside: avoid;
            }

            td {
                height: 4.3mm;
                padding: 0 0.6mm;
                font-size: 6pt;
                line-height: 1.1;
                border: 0.2mm solid #9ca3af;
            }

            tr.hour-start td {
                border-top: 0.5mm solid #374151;
            }

            td.operational {
                padding: 0;
                font-size: 7pt;
            }
        }
    </style>
</head>

<body>
    <div class="container">
        <div class="header">
            <h1>${escapeHtml(TEAM_NAME)} — Country Rostering Roster</h1>
            <p id="rosterRangeText"></p>
            <p id="snapshotText"></p>
        </div>

        <div class="controls">
            <label class="date-field">
                First roster day (7 days shown)
                <input
                    id="rosterStartDate"
                    type="date"
                    value="${initialStartDate}"
                >
            </label>

            <button
                id="applyDatesButton"
                class="btn btn-primary"
                type="button"
            >
                Show roster
            </button>

            <button
                id="nextWeekButton"
                class="btn btn-secondary"
                type="button"
            >
                Next 7 days
            </button>

            <button
                id="printButton"
                class="btn btn-secondary"
                type="button"
            >
                🖨️ Print / Save PDF
            </button>

            <button
                id="markSentButton"
                class="btn btn-primary"
                type="button"
            >
                Mark as sent to Country Rostering
            </button>

            <button
                id="closeButton"
                class="btn btn-secondary"
                type="button"
            >
                Close
            </button>
        </div>

        <form id="markSentPanel" class="mark-sent-panel" hidden>
            <p id="markSentQuestion"></p>

            <label class="date-field" for="markSentPassword">
                Roster manager password
                <input
                    id="markSentPassword"
                    type="password"
                    autocomplete="current-password"
                    required
                >
            </label>

            <div class="mark-sent-actions">
                <button
                    id="confirmMarkSentButton"
                    class="btn btn-primary"
                    type="submit"
                >
                    Confirm and mark as sent
                </button>

                <button
                    id="cancelMarkSentButton"
                    class="btn btn-secondary"
                    type="button"
                >
                    Cancel
                </button>
            </div>
        </form>

        <p id="sentStatus" class="sent-status" aria-live="polite"></p>

        <p class="print-help">
            To save as PDF: choose <strong>Save as PDF</strong>, paper size
            <strong>A4</strong>, layout <strong>Landscape</strong>,
            scale <strong>100%</strong>, and turn
            <strong>Background graphics</strong> on so the Op colours are included.
            The roster prints on two pages: 08:00–19:59 and 20:00–07:59.
        </p>

        <div id="rosterPages"></div>
    </div>

    <script>
        ${window.dsyAdelaideTime ? "(" + window.dsyAdelaideTime.toString() + ")(window);" : ""}
        (${initialiseCountryRosterWindow.toString()})(
            ${serialiseForInlineScript(snapshot)},
            ${getOperationalStatus.toString()}
        );
    <\/script>
</body>
</html>`;
        }

        /*
         * This function runs in the Country Rostering window.
         * The operational calculation is passed from the main page,
         * ensuring the rules are identical in every view.
         */
        function initialiseCountryRosterWindow(
            snapshot,
            calculateOperationalStatus
        ) {
            const events = snapshot.events;
            const HOURS_PER_DAY = snapshot.hoursPerDay;
            const MAX_CREW = snapshot.maxCrew;
            const DAYS_WIDE = 7;
            const ROSTER_START_HOUR = 8;
            const HOURS_PER_PAGE = 12;

            // Display allocation only — identical to the existing roster view.
            function allocateCrewSlots(bookings) {
                const levelOf = booking =>
                    String(booking.clinicalLevel || "").trim().toUpperCase();

                const recruits = bookings.filter(booking =>
                    levelOf(booking) === "REC"
                );

                if (bookings.length > MAX_CREW || recruits.length > 1) {
                    throw new Error(
                        "This timeslot contains more than three people or more than " +
                        "one recruit. Review the existing bookings in the booking list."
                    );
                }

                const priority = {
                    PARA: 0,
                    AO: 0,
                    AR: 1,
                    AA: 2
                };

                const nonRecruits = bookings
                    .map((booking, originalIndex) => ({
                        booking,
                        originalIndex
                    }))
                    .filter(item => levelOf(item.booking) !== "REC")
                    .sort((first, second) => {
                        const firstRank = priority[levelOf(first.booking)] ?? 3;
                        const secondRank = priority[levelOf(second.booking)] ?? 3;

                        return (
                            firstRank - secondRank ||
                            first.originalIndex - second.originalIndex
                        );
                    })
                    .map(item => item.booking);

                const slots = [null, null, null];

                nonRecruits.forEach((booking, index) => {
                    slots[index] = booking;
                });

                if (recruits.length === 1) {
                    slots[2] = recruits[0];
                }

                return slots;
            }

            function addHours(date, hours) {
                const result = new Date(date);
                result.setHours(result.getHours() + hours);
                return result;
            }

            function addDays(date, days) {
                const result = new Date(date);
                result.setDate(result.getDate() + days);
                return result;
            }

            function formatHour(hour) {
                return String(hour).padStart(2, "0") + ":00";
            }

            function formatHourEnd(hour) {
                return String(hour).padStart(2, "0") + ":59";
            }

            function formatDateForInput(date) {
                return date.getFullYear() + "-" +
                    String(date.getMonth() + 1).padStart(2, "0") + "-" +
                    String(date.getDate()).padStart(2, "0");
            }

            function parseDateInput(value) {
                if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
                    return null;
                }

                const parts = value.split("-").map(Number);

                const date = new Date(
                    parts[0],
                    parts[1] - 1,
                    parts[2]
                );

                return formatDateForInput(date) === value
                    ? date
                    : null;
            }

            function getBookingsForHour(hourStart) {
                const hourEnd = addHours(hourStart, 1);

                return events.filter(event =>
                    new Date(event.start) < hourEnd &&
                    new Date(event.end) > hourStart
                );
            }

            function getSelectedStartDate() {
                const startDate = parseDateInput(
                    document.getElementById("rosterStartDate").value
                );

                if (!startDate) {
                    window.alert("Please select a valid first roster day.");
                    return null;
                }

                return startDate;
            }

            function createRosterTable(days) {
                const table = document.createElement("table");

                const colgroup = document.createElement("colgroup");

                const timeCol = document.createElement("col");
                timeCol.className = "col-time";
                colgroup.appendChild(timeCol);

                days.forEach(() => {
                    const crewCol = document.createElement("col");
                    crewCol.className = "col-crew";

                    const opCol = document.createElement("col");
                    opCol.className = "col-op";

                    colgroup.append(crewCol, opCol);
                });

                table.appendChild(colgroup);

                const thead = document.createElement("thead");
                const headerRow = document.createElement("tr");
                const subHeaderRow = document.createElement("tr");

                const timeHeader = document.createElement("th");
                timeHeader.className = "time-col";
                timeHeader.textContent = "Time";
                timeHeader.rowSpan = 2;
                headerRow.appendChild(timeHeader);

                days.forEach(day => {
                    const dayHeader = document.createElement("th");
                    dayHeader.className = "day-header";
                    dayHeader.colSpan = 2;

                    dayHeader.textContent =
                        new Intl.DateTimeFormat("en-AU", {
                            weekday: "short",
                            day: "numeric",
                            month: "short"
                        }).format(day);

                    headerRow.appendChild(dayHeader);

                    const crewHeader = document.createElement("th");
                    crewHeader.className = "crew-header";
                    crewHeader.textContent = "Crew / level";

                    const operationalHeader = document.createElement("th");
                    operationalHeader.className = "operational-header";
                    operationalHeader.textContent = "Op";

                    subHeaderRow.append(crewHeader, operationalHeader);
                });

                thead.append(headerRow, subHeaderRow);
                table.appendChild(thead);

                return table;
            }

            function appendHourRows(tbody, hour) {
                const displayHour = hour.displayHour;

                for (
                    let crewSlot = 0;
                    crewSlot < MAX_CREW;
                    crewSlot++
                ) {
                    const row = document.createElement("tr");

                    row.className =
                        (displayHour >= 8 && displayHour <= 17
                            ? "day-shift"
                            : "night-shift") +
                        (crewSlot === 0 ? " hour-start" : "");

                    if (crewSlot === 0) {
                        const timeCell = document.createElement("td");
                        timeCell.className = "time-col";
                        timeCell.rowSpan = MAX_CREW;
                        timeCell.textContent = formatHour(displayHour);
                        row.appendChild(timeCell);
                    }

                    hour.dayBookings.forEach(({ bookings, slots }) => {
                        const booking = slots[crewSlot];

                        const crewCell = document.createElement("td");
                        crewCell.className = "crew-name";

                        if (
                            String(booking?.clinicalLevel || "")
                                .trim()
                                .toUpperCase() === "REC"
                        ) {
                            crewCell.classList.add("recruit-name");
                        }

                        if (booking) {
                            const levelLabel =
                                booking.clinicalLevel === "REC"
                                    ? "REC observer"
                                    : booking.clinicalLevel || "?";

                            crewCell.textContent =
                                booking.user + " (" + levelLabel + ")";

                            crewCell.title = crewCell.textContent;
                        }

                        row.appendChild(crewCell);

                        if (crewSlot === 0) {
                            const operational =
                                calculateOperationalStatus(
                                    bookings,
                                    snapshot.operationalRules
                                );

                            const operationalCell =
                                document.createElement("td");

                            operationalCell.className =
                                "operational" +
                                (operational.review ? " review" : "");

                            operationalCell.rowSpan = MAX_CREW;

                            operationalCell.textContent =
                                operational.code || "—";

                            // Drives the Op cell fill colour.
                            operationalCell.dataset.op =
                                String(operational.code || "").trim().toUpperCase();

                            operationalCell.title = operational.reason;

                            row.appendChild(operationalCell);
                        }
                    });

                    tbody.appendChild(row);
                }
            }

            function buildRoster(startDate) {
                const days = [];

                for (let offset = 0; offset < DAYS_WIDE; offset++) {
                    days.push(addDays(startDate, offset));
                }

                const pagesElement =
                    document.getElementById("rosterPages");

                pagesElement.innerHTML = "";

                const hourData = [];

                try {
                    for (
                        let rosterHour = 0;
                        rosterHour < HOURS_PER_DAY;
                        rosterHour++
                    ) {
                        const absoluteHour = ROSTER_START_HOUR + rosterHour;

                        hourData.push({
                            displayHour: absoluteHour % HOURS_PER_DAY,
                            dayBookings: days.map(day => {
                                const hourStart = new Date(day);
                                hourStart.setHours(absoluteHour, 0, 0, 0);

                                const bookings = getBookingsForHour(hourStart);

                                try {
                                    return {
                                        bookings,
                                        slots: allocateCrewSlots(bookings)
                                    };
                                } catch (error) {
                                    throw new Error(
                                        hourStart.toLocaleString("en-AU") +
                                        ": " + error.message
                                    );
                                }
                            })
                        });
                    }
                } catch (error) {
                    // Never print an incomplete or misleading roster.
                    const table = createRosterTable(days);
                    const tbody = document.createElement("tbody");
                    const errorRow = document.createElement("tr");
                    const errorCell = document.createElement("td");

                    errorCell.className = "error-cell";
                    errorCell.colSpan = 1 + days.length * 2;
                    errorCell.textContent =
                        "Roster requires review. " + error.message;

                    errorRow.appendChild(errorCell);
                    tbody.appendChild(errorRow);
                    table.appendChild(tbody);

                    const wrapper = document.createElement("div");
                    wrapper.className = "roster-wrapper";
                    wrapper.appendChild(table);
                    pagesElement.appendChild(wrapper);

                    document.getElementById("rosterRangeText").textContent =
                        "Roster not displayed: resolve the conflicting bookings first.";

                    document.getElementById("snapshotText").textContent = "";

                    displayedStartDate = null;
                    updateSentControls();

                    return;
                }

                const formatter = new Intl.DateTimeFormat("en-AU", {
                    weekday: "short",
                    day: "numeric",
                    month: "short",
                    year: "numeric"
                });

                const rangeText =
                    "Roster from " + formatter.format(startDate) +
                    " 08:00 to " +
                    formatter.format(addDays(startDate, DAYS_WIDE)) +
                    " 08:00.";

                const pageCount = Math.ceil(HOURS_PER_DAY / HOURS_PER_PAGE);

                for (let pageIndex = 0; pageIndex < pageCount; pageIndex++) {
                    const pageHours = hourData.slice(
                        pageIndex * HOURS_PER_PAGE,
                        (pageIndex + 1) * HOURS_PER_PAGE
                    );

                    const section = document.createElement("section");
                    section.className =
                        "roster-page" + (pageIndex > 0 ? " page-break" : "");

                    const caption = document.createElement("div");
                    caption.className = "page-caption";
                    caption.textContent =
                        snapshot.teamName +
                        " — Page " + (pageIndex + 1) + " of " + pageCount +
                        " · " + formatHour(pageHours[0].displayHour) +
                        " to " +
                        formatHourEnd(pageHours[pageHours.length - 1].displayHour) +
                        " · " + rangeText;

                    const table = createRosterTable(days);
                    const tbody = document.createElement("tbody");

                    pageHours.forEach(hour => appendHourRows(tbody, hour));

                    table.appendChild(tbody);

                    const wrapper = document.createElement("div");
                    wrapper.className = "roster-wrapper";
                    wrapper.appendChild(table);

                    section.append(caption, wrapper);
                    pagesElement.appendChild(section);
                }

                document.getElementById("rosterRangeText").textContent =
                    rangeText;

                displayedStartDate = startDate;
                closeMarkSentPanel();
                updateSentControls();

                document.getElementById("snapshotText").textContent =
                    "Snapshot generated " +
                    new Date(snapshot.generatedAt)
                        .toLocaleString("en-AU") +
                    ". Refresh the main page and reopen this window for updates.";
            }

            function showSelectedRoster() {
                const startDate = getSelectedStartDate();

                if (!startDate) return;

                buildRoster(startDate);
            }

            /*
             * Hard-copy cut-off: the end of the 7 days on screen.
             * Everything before the cut-off counts as sent.
             */
            let displayedStartDate = null;
            let knownSentUntil = snapshot.rosterSentUntil
                ? new Date(snapshot.rosterSentUntil)
                : null;

            const cutOffFormatter = new Intl.DateTimeFormat("en-AU", {
                weekday: "short",
                day: "numeric",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                hour12: false
            });

            function getDisplayedCutOff() {
                if (!displayedStartDate) return null;

                const cutOff = addDays(displayedStartDate, DAYS_WIDE);
                cutOff.setHours(ROSTER_START_HOUR, 0, 0, 0);
                return cutOff;
            }

            function setSentStatus(text, kind) {
                const status = document.getElementById("sentStatus");
                status.className = "sent-status" + (kind ? " " + kind : "");
                status.textContent = text;
            }

            function updateSentControls() {
                const button = document.getElementById("markSentButton");
                const cutOff = getDisplayedCutOff();

                const current = knownSentUntil
                    ? "Hard copy currently marked as sent up until " +
                      cutOffFormatter.format(knownSentUntil) + "."
                    : "No hard-copy cut-off is currently set.";

                if (!cutOff) {
                    button.disabled = true;
                    setSentStatus(current, "");
                    return;
                }

                if (knownSentUntil && cutOff <= knownSentUntil) {
                    button.disabled = true;
                    button.textContent = "Already sent up to here";
                    setSentStatus(current, "");
                    return;
                }

                button.disabled = false;
                button.textContent =
                    "Mark as sent up until " + cutOffFormatter.format(cutOff);
                setSentStatus(current, "");
            }

            /*
             * The PDF window makes the request itself so it works even when
             * the main page is a paused background tab (phones and tablets).
             * Its only request carries the manager password, so it is sent
             * as a POST body (never in the web address), in the same format
             * the Apps Script's doPost reads.
             */
            async function callRosterApi(action, payload) {
                const controller = new AbortController();
                const timer = setTimeout(() => controller.abort(), 60000);

                let data;

                try {
                    // Supabase team: the signed-in manager marks it sent.
                    const sb = snapshot.supabase;
                    const response = sb
                        ? await fetch(sb.url + "/rest/v1/rpc/roster_set_sent", {
                            method: "POST",
                            headers: {
                                "Content-Type": "application/json",
                                apikey: sb.key,
                                Authorization: "Bearer " + sb.token
                            },
                            body: JSON.stringify({
                                p_group: sb.groupId,
                                p_until: payload.sentUntil,
                                p_editing: false
                            }),
                            signal: controller.signal
                        })
                        : await fetch(snapshot.apiUrl, {
                        method: "POST",
                        headers: { "Content-Type": "text/plain;charset=utf-8" },
                        body: JSON.stringify({
                            ...payload,
                            action,
                            team: snapshot.teamName
                        }),
                        redirect: "follow",
                        credentials: "omit",
                        signal: controller.signal
                    });

                    if (sb) {
                        const body = await response.json();

                        if (!response.ok) {
                            const refused = new Error(
                                (body && body.message) || "The request was rejected."
                            );
                            refused.serverRejected = true;
                            throw refused;
                        }

                        return {
                            success: true,
                            team: snapshot.teamName,
                            rosterSubmission: {
                                team: snapshot.teamName,
                                sentUntil: body.sent_until,
                                markedSentAt: body.marked_at,
                                updatedAt: body.updated_at
                            }
                        };
                    }

                    if (!response.ok) {
                        throw new Error(
                            "Apps Script returned HTTP " + response.status + "."
                        );
                    }

                    data = await response.json();
                } catch (error) {
                    if (error.name === "AbortError") {
                        throw new Error("The request timed out.");
                    }

                    if (error instanceof TypeError || error instanceof SyntaxError) {
                        throw new Error("Failed to reach Apps Script. Check the connection.");
                    }

                    throw error;
                } finally {
                    clearTimeout(timer);
                }

                if (!data || typeof data !== "object") {
                    throw new Error("Apps Script returned an invalid response.");
                }

                if (data.success === false || data.error) {
                    const rejection = new Error(
                        data.error || "The request was rejected."
                    );
                    rejection.serverRejected = true;
                    throw rejection;
                }

                return data;
            }

            function notifyMainPage(result) {
                // Direct update when the main page is running.
                try {
                    if (
                        window.opener &&
                        !window.opener.closed &&
                        typeof window.opener.applyCountryRosterSentResult === "function"
                    ) {
                        window.opener.applyCountryRosterSentResult(result);
                    }
                } catch (error) {
                    console.warn("Main page could not be updated directly:", error);
                }

                // Delivered when a paused main page is shown again.
                try {
                    localStorage.setItem(
                        snapshot.sentStorageKey,
                        JSON.stringify({ result, at: Date.now() })
                    );
                } catch (error) {
                    console.warn("Main page update could not be stored:", error);
                }
            }

            /*
             * Confirmation and password are asked in an inline form rather
             * than confirm()/prompt(): Chrome on iPhone blocks those dialogs
             * in windows opened by the page.
             */
            let pendingCutOff = null;

            function closeMarkSentPanel() {
                pendingCutOff = null;
                document.getElementById("markSentPanel").hidden = true;
                document.getElementById("markSentPassword").value = "";
            }

            function openMarkSentPanel() {
                const cutOff = getDisplayedCutOff();
                if (!cutOff) return;

                pendingCutOff = cutOff;

                document.getElementById("markSentQuestion").textContent =
                    "Mark the hard-copy roster for " + snapshot.teamName +
                    " as sent to Country Rostering up until " +
                    cutOffFormatter.format(cutOff) + "? Changes to any " +
                    "shift starting before then will require Country " +
                    "Rostering to be notified.";

                const panel = document.getElementById("markSentPanel");
                panel.hidden = false;
                setSentStatus("", "");

                panel.scrollIntoView({ block: "nearest" });
                const passwordInput = document.getElementById("markSentPassword");

                if (snapshot.supabase) {
                    // Signed-in manager: no password to type.
                    passwordInput.required = false;
                    passwordInput.closest("label").hidden = true;
                } else {
                    passwordInput.focus();
                }
            }

            async function submitMarkSent(event) {
                event.preventDefault();

                const cutOff = pendingCutOff;
                const managerPassword = snapshot.supabase
                    ? "signed-in"
                    : document.getElementById("markSentPassword").value;

                if (!cutOff || !managerPassword) return;

                closeMarkSentPanel();

                const button = document.getElementById("markSentButton");
                button.disabled = true;
                setSentStatus("Saving…", "");

                try {
                    const result = await callRosterApi("markRosterSent", {
                        managerPassword,
                        sentUntil: cutOff.toISOString()
                    });

                    const saved = new Date(result?.rosterSubmission?.sentUntil);

                    if (!Number.isFinite(saved.getTime())) {
                        throw new Error(
                            "Apps Script did not return the saved cut-off. " +
                            "Refresh the main roster page to check it."
                        );
                    }

                    knownSentUntil = saved;
                    notifyMainPage(result);
                    updateSentControls();

                    setSentStatus(
                        "Marked as sent up until " +
                        cutOffFormatter.format(saved) + ".",
                        "ok"
                    );
                } catch (error) {
                    let message = error.message ||
                        "Unable to save the hard-copy cut-off.";

                    if (!error.serverRejected) {
                        message +=
                            " The server may still have saved it. Refresh the " +
                            "main roster page and check the hard-copy status " +
                            "before trying again.";
                    }

                    updateSentControls();
                    setSentStatus(message, "error");
                }

                document.getElementById("sentStatus")
                    .scrollIntoView({ block: "nearest" });
            }

            document.getElementById("markSentButton")
                .addEventListener("click", openMarkSentPanel);

            document.getElementById("markSentPanel")
                .addEventListener("submit", submitMarkSent);

            document.getElementById("cancelMarkSentButton")
                .addEventListener("click", closeMarkSentPanel);

            document.getElementById("applyDatesButton")
                .addEventListener("click", showSelectedRoster);

            if (snapshot.showOnDateChange) {
                // The roster follows the date straight away, so the
                // Show roster button is not needed.
                document.getElementById("applyDatesButton").style.display = "none";

                document.getElementById("rosterStartDate")
                    .addEventListener("change", event => {
                        if (event.target.value) showSelectedRoster();
                    });
            }

            document.getElementById("nextWeekButton")
                .addEventListener("click", () => {
                    const startDate = getSelectedStartDate();

                    if (!startDate) return;

                    const nextStartDate = addDays(startDate, DAYS_WIDE);

                    document.getElementById("rosterStartDate").value =
                        formatDateForInput(nextStartDate);

                    buildRoster(nextStartDate);
                });

            document.getElementById("printButton")
                .addEventListener("click", () => window.print());

            document.getElementById("closeButton")
                .addEventListener("click", () => window.close());

            showSelectedRoster();
        }

        function setLoading(loading) {
            isLoading = loading;

            refreshButton.disabled = loading;
            viewRosterButton.disabled = loading || !hasLoadedBookings;
            countryRosterViewButton.disabled = loading || !hasLoadedBookings;

            updateRosterManagerControls();

            // Freeze booking inputs while a roster operation is running.
            nameInput.disabled = loading;
            clinicalLevelSelect.disabled = loading;
            bookingDateInput.disabled = loading;
            startTimeSelect.disabled = loading;
            restrictionSelect.disabled = loading;

            finishTimeSelect.disabled =
                loading || startTimeSelect.value === "";

            document.querySelectorAll("[data-cancel-id], [data-edit-id]")
                .forEach(button => {
                    button.disabled =
                        loading ||
                        !hasLoadedBookings ||
                        !submissionStatusLoaded;
                });

            updateBookingSummary();
        }

        function setConnectionStatus(message, statusClass) {
            connectionStatus.className = "connection-status";

            if (statusClass) {
                connectionStatus.classList.add(statusClass);
            }

            connectionStatus.textContent = message;
        }

        function createId() {
            if (
                window.crypto &&
                typeof window.crypto.randomUUID === "function"
            ) {
                return window.crypto.randomUUID();
            }

            return Date.now().toString(36) +
                Math.random().toString(36).slice(2);
        }

        function normaliseName(value) {
            return String(value || "")
                .trim()
                .toLocaleLowerCase();
        }

        function startOfDay(date) {
            const result = new Date(date);
            result.setHours(0, 0, 0, 0);
            return result;
        }
                /*
         * A roster day begins at 08:00.
         *
         * Before 08:00, the current roster day started on the
         * previous calendar date.
         */
        function startOfRosterDay(date = new Date()) {
            const result = startOfDay(date);

            if (date.getHours() < ROSTER_START_HOUR) {
                result.setDate(result.getDate() - 1);
            }

            return result;
        }

        function startOfCurrentHour(date) {
            const result = new Date(date);
            result.setMinutes(0, 0, 0);
            return result;
        }

        function addHours(date, hours) {
            const result = new Date(date);
            result.setHours(result.getHours() + hours);
            return result;
        }

        function addDays(date, days) {
            const result = new Date(date);
            result.setDate(result.getDate() + days);
            return result;
        }

        function formatDateKey(date) {
            const year = date.getFullYear();

            const month = String(date.getMonth() + 1)
                .padStart(2, "0");

            const day = String(date.getDate())
                .padStart(2, "0");

            return `${year}-${month}-${day}`;
        }

        function parseDateKey(value) {
            if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
                return null;
            }

            const [year, month, day] =
                value.split("-").map(Number);

            const date = new Date(
                year,
                month - 1,
                day,
                0,
                0,
                0,
                0
            );

            return formatDateKey(date) === value
                ? date
                : null;
        }

        function formatHour(hour) {
            return String(hour).padStart(2, "0") + ":00";
        }

        function formatDayHeading(date) {
            return new Intl.DateTimeFormat("en-AU", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric"
            }).format(date);
        }

        function formatDateTime(date) {
            const datePart = new Intl.DateTimeFormat("en-AU", {
                weekday: "short",
                day: "numeric",
                month: "short",
                year: "numeric"
            }).format(date);

            return `${datePart} at ${formatHour(date.getHours())}`;
        }

        function formatHourPeriod(hourStart) {
            const hourEnd = addHours(hourStart, 1);

            return (
                `${formatDateTime(hourStart)}–` +
                formatHour(hourEnd.getHours())
            );
        }

        function isSameDay(first, second) {
            return first.getFullYear() === second.getFullYear() &&
                first.getMonth() === second.getMonth() &&
                first.getDate() === second.getDate();
        }

        function escapeHtml(value) {
            return String(value ?? "")
                .replace(/&/g, "&amp;")
                .replace(/</g, "&lt;")
                .replace(/>/g, "&gt;")
                .replace(/"/g, "&quot;")
                .replace(/'/g, "&#039;");
        }

        /*
         * "Phone Country Rostering" pop-up. A plain alert() cannot hold a
         * link, so this one has a tap-to-call button (tel:) that opens the
         * phone's dialler, plus the number written out for computers.
         */
        const COUNTRY_ROSTERING_PHONE = "1300 850 985";

        function showPhoneCountryRostering(title, message) {
            const overlay = document.createElement("div");
            overlay.setAttribute("role", "dialog");
            overlay.setAttribute("aria-modal", "true");
            overlay.style.cssText =
                "position:fixed;inset:0;z-index:2990;display:flex;" +
                "align-items:center;justify-content:center;padding:16px;" +
                "background:rgba(0,0,0,0.55)";

            const box = document.createElement("div");
            box.style.cssText =
                "background:#fff;color:#1a1a1a;max-width:380px;width:100%;" +
                "border-radius:14px;padding:22px 20px;text-align:center;" +
                "box-shadow:0 10px 30px rgba(0,0,0,0.3);font-size:16px;line-height:1.45";

            const heading = document.createElement("h3");
            heading.textContent = title;
            heading.style.cssText = "margin:0 0 10px;font-size:19px";

            const text = document.createElement("p");
            text.textContent = message;
            text.style.cssText = "margin:0 0 16px;white-space:pre-line";

            const call = document.createElement("a");
            call.href = "tel:" + COUNTRY_ROSTERING_PHONE.replace(/\s+/g, "");
            call.textContent = "📞 Call " + COUNTRY_ROSTERING_PHONE;
            call.style.cssText =
                "display:block;background:#1b7f3b;color:#fff;text-decoration:none;" +
                "font-weight:700;font-size:18px;padding:14px;border-radius:10px;margin-bottom:10px";

            const close = document.createElement("button");
            close.type = "button";
            close.textContent = "Close";
            close.style.cssText =
                "display:block;width:100%;background:#eee;color:#1a1a1a;border:0;" +
                "font-size:16px;padding:12px;border-radius:10px;cursor:pointer";
            close.addEventListener("click", () => overlay.remove());

            box.append(heading, text, call, close);
            overlay.append(box);
            document.body.append(overlay);
            call.focus();
        }

        function showToast(message, action) {
            clearTimeout(toastTimer);
            toast.textContent = message;
            toast.classList.toggle("has-action", Boolean(action));

            // Optional button, e.g. "Add to calendar" after a booking.
            if (action) {
                const button = document.createElement("button");
                button.type = "button";
                button.className = "toast-action";
                button.textContent = action.label;
                button.addEventListener("click", () => {
                    toast.classList.remove("show");
                    action.onClick();
                });
                toast.append(" ", button);
            }

            toast.classList.add("show");

            toastTimer = setTimeout(() => {
                toast.classList.remove("show");
            }, action ? 10000 : 5000);
        }

        /* ----- Calendar file for a shift -----
         *
         * Builds a standard .ics event (no alarm) and downloads it. iPhones
         * offer to view the file, then "Add to Calendar"; other phones and
         * computers open the downloaded file in their calendar app. The event does not update if the
         * shift is later changed or cancelled.
         */
        function icsText(value) {
            return String(value ?? "")
                .replace(/\\/g, "\\\\")
                .replace(/\r?\n/g, "\\n")
                .replace(/([,;])/g, "\\$1");
        }

        function icsDate(value) {
            return new Date(value).toISOString()
                .replace(/[-:]/g, "")
                .replace(/\.\d{3}/, "");
        }

        function buildShiftCalendarFile(event) {
            const pageUrl = location.href.split("#")[0];
            const details = [
                `${event.user} · ${event.clinicalLevel || "Level not set"} · ` +
                    `Flexibility ${event.restriction || "N"}`,
                `${TEAM_NAME} roster: ${pageUrl}`,
                "If this shift changes or is cancelled, update your calendar too."
            ].join("\n");

            return [
                "BEGIN:VCALENDAR",
                "VERSION:2.0",
                "PRODID:-//DSY Training//Crew Shift Roster//EN",
                "CALSCALE:GREGORIAN",
                "METHOD:PUBLISH",
                "BEGIN:VEVENT",
                `UID:${icsText(event.id)}@dsytraining.com`,
                `DTSTAMP:${icsDate(new Date())}`,
                `DTSTART:${icsDate(event.start)}`,
                `DTEND:${icsDate(event.end)}`,
                `SUMMARY:${icsText(`Ambulance shift – ${TEAM_NAME}`)}`,
                `DESCRIPTION:${icsText(details)}`,
                `URL:${pageUrl}`,
                "END:VEVENT",
                "END:VCALENDAR",
                ""
            ].join("\r\n");
        }

        function downloadShiftCalendarFile(event) {
            const ics = buildShiftCalendarFile(event);
            const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");

            link.href = url;
            link.download =
                `${TEAM_NAME.replace(/\s+/g, "-")}-shift-` +
                `${formatDateKey(new Date(event.start))}.ics`;
            document.body.appendChild(link);
            link.click();
            link.remove();

            setTimeout(() => URL.revokeObjectURL(url), 1000);
        }

        /*
         * Thank-you lines, one picked at random per booking (written by
         * Claude for the owner to review).
         */
        const THANK_YOU_LINES = [
            "Your availability is invaluable to your community.",
            "Every shift you cover means help is close by when someone needs it.",
            "Thanks for keeping an ambulance ready for your town.",
            "Your time makes a real difference to people on their worst day.",
            "Volunteers like you keep the Eyre Peninsula covered.",
            "Because of you, someone nearby can get help sooner.",
            "Your community is lucky to have you on the roster.",
            "Thanks for giving your time. It matters more than you know."
        ];

        function pickThankYouLine() {
            return THANK_YOU_LINES[Math.floor(Math.random() * THANK_YOU_LINES.length)];
        }

         /*
 * Thank-you message with confetti.
 * Shown only after a confirmed booking, never for cancellations.
 */
 let thankYouTimer;
 let confettiFrame;
 function showThankYouConfetti(thankYouLine) {
 // Respect users who have asked their device to reduce motion.
 const reduceMotion =
 window.matchMedia &&
 window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 document.querySelector(".thank-you-banner")?.remove();
 document.querySelector(".confetti-canvas")?.remove();
 cancelAnimationFrame(confettiFrame);
 clearTimeout(thankYouTimer);
 const banner = document.createElement("div");
 banner.className = "thank-you-banner";
 banner.setAttribute("role", "status");
 banner.innerHTML =
 '<p class="thank-you-title">Thank you! 🎉</p>' +
 '<p class="thank-you-text">Your shift has been booked.</p>';
 if (thankYouLine) {
 const line = document.createElement("p");
 line.className = "thank-you-text";
 line.textContent = thankYouLine;
 banner.appendChild(line);
 }
 // No banner when the phone pop-up carries the thank-you.
 if (thankYouLine === null) banner.hidden = true;
 document.body.appendChild(banner);
 requestAnimationFrame(() => banner.classList.add("show"));
 const removeAll = () => {
 banner.classList.remove("show");
 setTimeout(() => banner.remove(), 300);
 };
 if (reduceMotion) {
 thankYouTimer = setTimeout(removeAll, 5000);
 return;
 }
 const canvas = document.createElement("canvas");
 canvas.className = "confetti-canvas";
 canvas.setAttribute("aria-hidden", "true");
 document.body.appendChild(canvas);
 const context = canvas.getContext("2d");
 const ratio = window.devicePixelRatio || 1;
 canvas.width = window.innerWidth * ratio;
 canvas.height = window.innerHeight * ratio;
 context.scale(ratio, ratio);
 const colours = [
 "#1f5b43", "#4aa37c", "#e3a712",
 "#0284c7", "#dc2626", "#a855f7", "#ec4899"
 ];
 const width = window.innerWidth;
 const height = window.innerHeight;
 const pieces = Array.from({ length: 140 }, () => ({
 x: Math.random() * width,
 y: -20 - Math.random() * height * 0.5,
 size: 6 + Math.random() * 6,
 colour: colours[Math.floor(Math.random() * colours.length)],
 speedY: 2 + Math.random() * 3.5,
 speedX: -1.5 + Math.random() * 3,
 rotation: Math.random() * Math.PI * 2,
 spin: -0.2 + Math.random() * 0.4
 }));
 const startTime = performance.now();
 const duration = 3500;
 function frame(now) {
 const elapsed = now - startTime;
 context.clearRect(0, 0, width, height);
 pieces.forEach(piece => {
 piece.x += piece.speedX;
 piece.y += piece.speedY;
 piece.rotation += piece.spin;
 context.save();
 context.translate(piece.x, piece.y);
 context.rotate(piece.rotation);
 context.fillStyle = piece.colour;
 context.globalAlpha = Math.max(0, 1 - elapsed / duration);
 context.fillRect(
 -piece.size / 2,
 -piece.size / 2,
 piece.size,
 piece.size * 0.6
 );
 context.restore();
 });
 if (elapsed < duration) {
 confettiFrame = requestAnimationFrame(frame);
 } else {
 canvas.remove();
 }
 }
 confettiFrame = requestAnimationFrame(frame);
 thankYouTimer = setTimeout(removeAll, 5000);
 }
