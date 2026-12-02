/*
 * Adelaide time for the roster pages.
 *
 * The roster code works in the device's local time (getHours, setHours,
 * new Date(y, m, d, h) ...). On a phone set to another time zone (WA, NSW,
 * overseas) every hour on the roster moved by the difference. This script
 * makes local time mean Australia/Adelaide on these pages, whatever the
 * device is set to: the Date local getters and setters, the Date
 * constructor and Date.parse for local times, getTimezoneOffset, and the
 * default time zone of toLocale*String and Intl.DateTimeFormat.
 *
 * It does nothing when the device is already on Adelaide time. Load it
 * before any other roster script. The print windows install it again from
 * dsyAdelaideTime.toString() (see roster.js).
 */
(function () {
    function dsyAdelaideTime(win) {
        var TZ = "Australia/Adelaide";
        var OD = win.Date;
        var ODTF = win.Intl && win.Intl.DateTimeFormat;
        if (!ODTF || OD.__dsyAdelaide) return;

        var deviceZone = "";
        try { deviceZone = new ODTF().resolvedOptions().timeZone || ""; } catch (e) {}
        if (deviceZone === TZ) return;

        var proto = OD.prototype;
        var orig = {
            getTime: proto.getTime,
            setTime: proto.setTime,
            getTimezoneOffset: proto.getTimezoneOffset,
            toLocaleString: proto.toLocaleString,
            toLocaleDateString: proto.toLocaleDateString,
            toLocaleTimeString: proto.toLocaleTimeString
        };

        var parts;
        try {
            parts = new ODTF("en-US", {
                timeZone: TZ, hourCycle: "h23",
                year: "numeric", month: "numeric", day: "numeric",
                hour: "numeric", minute: "numeric", second: "numeric"
            });
        } catch (e) {
            return; // no time zone data: leave the device's time alone
        }

        // Adelaide offset from UTC (ms) at instant t. Offsets only change on
        // quarter hours, so cache by quarter hour.
        var cache = {};
        function offsetAt(t) {
            var key = Math.floor(t / 900000);
            if (cache[key] !== undefined) return cache[key];
            var p = {};
            parts.formatToParts(new OD(t)).forEach(function (x) { p[x.type] = +x.value; });
            var secs = Math.floor(t / 1000) * 1000;
            var off = OD.UTC(p.year, p.month - 1, p.day, p.hour % 24, p.minute, p.second) - secs;
            cache[key] = off;
            return off;
        }

        // Instant -> Adelaide wall clock written as a UTC timestamp, and back.
        function toWall(t) { return t + offsetAt(t); }
        function fromWall(w) {
            var t = w - offsetAt(w);
            return w - offsetAt(t);
        }

        function wallDate(d) {
            return new OD(toWall(orig.getTime.call(d)));
        }

        ["FullYear", "Month", "Date", "Day", "Hours", "Minutes", "Seconds", "Milliseconds"]
            .forEach(function (name) {
                var utcGet = proto["getUTC" + name];
                proto["get" + name] = function () {
                    var t = orig.getTime.call(this);
                    if (t !== t) return NaN;
                    return utcGet.call(new OD(toWall(t)));
                };
                if (name === "Day") return;
                var utcSet = proto["setUTC" + name];
                proto["set" + name] = function () {
                    var t = orig.getTime.call(this);
                    var w;
                    if (t !== t) {
                        if (name !== "FullYear") return NaN;
                        w = new OD(0);
                    } else {
                        w = wallDate(this);
                    }
                    utcSet.apply(w, arguments);
                    var wt = orig.getTime.call(w);
                    return orig.setTime.call(this, wt !== wt ? NaN : fromWall(wt));
                };
            });

        proto.getTimezoneOffset = function () {
            var t = orig.getTime.call(this);
            if (t !== t) return NaN;
            return -offsetAt(t) / 60000;
        };

        function withZone(fn) {
            return function (locales, options) {
                var o = Object.assign({}, options || {});
                if (!o.timeZone) o.timeZone = TZ;
                return fn.call(this, locales, o);
            };
        }
        proto.toLocaleString = withZone(orig.toLocaleString);
        proto.toLocaleDateString = withZone(orig.toLocaleDateString);
        proto.toLocaleTimeString = withZone(orig.toLocaleTimeString);

        function DTF(locales, options) {
            var o = Object.assign({}, options || {});
            if (!o.timeZone) o.timeZone = TZ;
            return new ODTF(locales, o);
        }
        DTF.prototype = ODTF.prototype;
        DTF.supportedLocalesOf = ODTF.supportedLocalesOf;
        win.Intl.DateTimeFormat = DTF;

        // A date-time string without a zone is local time (Adelaide here).
        // Date-only "YYYY-MM-DD" is UTC by the standard and is left alone.
        var HAS_ZONE = /(Z|[+-]\d{2}:?\d{2}|GMT|UTC)\s*$/i;
        var DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;
        function parseLocal(s) {
            var t = OD.parse(s);
            if (t !== t) return NaN;
            var str = String(s).trim();
            if (HAS_ZONE.test(str) || DATE_ONLY.test(str) || /GMT[+-]/i.test(str)) return t;
            // OD.parse read it as device-local: undo that, then read it as Adelaide.
            var deviceWall = t - orig.getTimezoneOffset.call(new OD(t)) * 60000;
            return fromWall(deviceWall);
        }

        function D(a, b, c, d, e, f, g) {
            if (!(this instanceof D)) return new D().toString();
            var n = arguments.length;
            if (n === 0) return new OD();
            if (n === 1) {
                if (typeof a === "string") return new OD(parseLocal(a));
                return new OD(a instanceof OD ? orig.getTime.call(a) : a);
            }
            var w = OD.UTC(a, b, n > 2 ? c : 1, n > 3 ? d : 0, n > 4 ? e : 0, n > 5 ? f : 0, n > 6 ? g : 0);
            return new OD(w !== w ? NaN : fromWall(w));
        }
        D.prototype = proto;
        D.now = OD.now;
        D.UTC = OD.UTC;
        D.parse = function (s) { return parseLocal(String(s)); };
        D.__dsyAdelaide = true;
        D.toString = function () { return OD.toString(); };
        win.Date = D;
    }

    window.dsyAdelaideTime = dsyAdelaideTime;
    dsyAdelaideTime(window);
})();
