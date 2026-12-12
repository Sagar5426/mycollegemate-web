/* My College Mate – client-side localization. No translation API required. */
(() => {
    'use strict';
    const EN = {
  "title": "Shared Timetable | My College Mate",
  "description": "View and import a shared college timetable with My College Mate.",
  "language": "Language",
  "eyebrow": "Instant timetable import",
  "headline": "Import your full timetable <accent>in one tap.</accent>",
  "heroDesc": "No manual entry. Add every subject, class time and room from this shared timetable to My College Mate.",
  "openApp": "Open Timetable in My College Mate",
  "hintIdle": "Open a shared timetable to import it into the app.",
  "hintReady": "Already have the app? Tap to open and review your import.",
  "iosSoon": "Instant timetable import is coming soon on iOS.",
  "appStorePrefix": "Download on the",
  "playStorePrefix": "Get it on",
  "download": "Download My College Mate",
  "myTimetable": "My timetable",
  "ready": "Ready to import",
  "noScript": "Please enable JavaScript to view your shared timetable.",
  "loading": "Loading timetable",
  "loadingDesc": "Getting the shared schedule ready for you.",
  "retry": "Try again",
  "schedule": "College class schedule",
  "scheduleDesc": "Choose a day to see its classes, or view the entire week.",
  "subjects": "Subjects",
  "weeklyClasses": "Weekly classes",
  "classDays": "Class days",
  "chooseDay": "Choose schedule day",
  "raw": "View raw timetable data (JSON)",
  "share": "Share timetable",
  "copyLink": "Copy link",
  "copyData": "Copy data",
  "shareTools": "Share and export",
  "footerBadge": "Solo Student Project",
  "footerTitle": "Built by one student, for every student",
  "footerStory": "My College Mate is crafted and maintained by a solo student developer to take the stress out of tracking classes and attendance. Keeping a solo app running takes huge effort—if it has saved you time this semester, please take 10 seconds to leave a 5-star review on the App Store or Google Play. Every single review keeps this project alive and helps other students discover it!",
  "rateAppStore": "Rate 5★ on App Store",
  "ratePlayStore": "Rate 5★ on Google Play",
  "learnAboutUsTitle": "Learn About Us",
  "learnAboutUsDesc": "Explore full app features, privacy details, and support on our main website.",
  "learnAboutUsBtn": "Learn About Us",
  "allDays": "All days",
  "today": "Today",
  "allWeek": "All classes this week",
  "classesOne": "{n} class",
  "classesOther": "{n} classes",
  "empty": "No classes scheduled",
  "emptyDesc": "Enjoy your free time.",
  "invalidTitle": "No valid timetable link",
  "invalidDesc": "Open a shared link or scan a QR code from My College Mate to view a timetable.",
  "missingTitle": "Timetable not found",
  "missingDesc": "This shared link may have expired or been removed. Ask the sender for a new link.",
  "badTitle": "Unable to read timetable",
  "badDesc": "This timetable contains invalid data. Ask the sender to share it again.",
  "failedTitle": "Could not load timetable",
  "failedDesc": "Check your internet connection and try again. The timetable may no longer be accessible.",
  "copyFailed": "Could not copy. Try selecting and copying the text manually.",
  "linkCopied": "Share link copied",
  "dataCopied": "Timetable data copied",
  "shareTitle": "My College Mate timetable",
  "opening": "Opening My College Mate…",
  "notOpened": "If the app did not open, install or update it using the store links below and try again.",
  "unavailable": "N/A"
};
    const supported = ['en','hi','es','fr','de','it','pt-BR','pt-PT','ja','ko','ru','tr','vi','ar'];
    const cache = new Map(); // English JSON is loaded too; EN is the offline fallback.
    const storageKey = 'mcm-language';
    let locale = 'en', strings = EN, generation = 0;
    let selector;

    function resolveLanguage(value) {
        if (typeof value !== 'string') return null;
        const tag = value.replace(/_/g, '-').toLowerCase();
        const exact = supported.find(code => code.toLowerCase() === tag);
        if (exact) return exact;
        const base = tag.split('-')[0];
        if (base === 'pt') return tag === 'pt-pt' ? 'pt-PT' : 'pt-BR';
        return supported.includes(base) ? base : null;
    }

    function preferredLanguage() {
        try {
            const saved = resolveLanguage(localStorage.getItem(storageKey));
            if (saved) return saved;
        } catch (_) { /* Private browsing may disable storage. */ }
        for (const tag of navigator.languages || [navigator.language]) {
            const code = resolveLanguage(tag);
            if (code) return code;
        }
        return 'en';
    }

    function t(key) { return strings[key] ?? EN[key] ?? key; }
    function number(value) { return new Intl.NumberFormat(locale).format(value); }
    function classes(count) {
        const category = new Intl.PluralRules(locale).select(count);
        const key = 'classes' + category[0].toUpperCase() + category.slice(1);
        const template = strings[key] ?? strings.classesOther ?? EN.classesOther;
        return template.replace('{n}', number(count));
    }
    function day(index, short = false) {
        // 2024-01-01 was Monday. UTC prevents time-zone shifts.
        const date = new Date(Date.UTC(2024, 0, 1 + index));
        return new Intl.DateTimeFormat(locale, { weekday: short ? 'short' : 'long', timeZone: 'UTC' }).format(date);
    }
    function time(value, parse) {
        if (value === 'N/A') return t('unavailable');
        const minutes = parse(value);
        if (!Number.isFinite(minutes)) return value;
        const date = new Date(Date.UTC(2024, 0, 1, Math.floor(minutes / 60), minutes % 60));
        return new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' }).format(date);
    }

    function apply() {
        document.documentElement.lang = locale;
        document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
        document.title = t('title');
        document.querySelector('meta[name="description"]').content = t('description');
        document.querySelector('meta[property="og:title"]').content = t('title');
        document.querySelector('meta[property="og:description"]').content = t('description');
        for (const element of document.querySelectorAll('[data-i18n]')) {
            element.textContent = t(element.dataset.i18n);
        }
        for (const element of document.querySelectorAll('[data-i18n-aria]')) {
            element.setAttribute('aria-label', t(element.dataset.i18nAria));
        }
        // Only the accent is styled. Translation files are never interpreted as HTML.
        for (const element of document.querySelectorAll('[data-i18n-headline]')) {
            const text = t(element.dataset.i18nHeadline);
            const match = text.match(/^([\s\S]*?)<accent>([\s\S]*?)<\/accent>([\s\S]*)$/);
            if (!match) { element.textContent = text; continue; }
            const accent = document.createElement('span');
            accent.textContent = match[2];
            element.replaceChildren(document.createTextNode(match[1]), accent, document.createTextNode(match[3]));
        }
        selector.value = locale;
        window.dispatchEvent(new Event('mcm:languagechange'));
    }

    async function setLanguage(value, save = false) {
        const requested = resolveLanguage(value) || 'en';
        const token = ++generation;
        let next = cache.get(requested);
        if (!next) {
            try {
                const response = await fetch('./locales/' + requested + '.json');
                if (!response.ok) throw new Error('Locale file unavailable');
                const data = await response.json();
                if (!data || !Object.keys(EN).every(key => typeof data[key] === 'string')) throw new Error('Incomplete locale');
                next = data;
                cache.set(requested, next);
            } catch (error) {
                console.warn('Unable to load locale:', requested, error);
            }
        }
        // Ignore slow responses from an older selection.
        if (token !== generation) return;
        locale = next ? requested : 'en';
        strings = next || EN;
        if (save && next) {
            try { localStorage.setItem(storageKey, locale); } catch (_) { }
        }
        apply();
    }

    function init() {
        selector = document.getElementById('languageSelect');
        selector.addEventListener('change', () => setLanguage(selector.value, true));
        setLanguage(preferredLanguage());
    }
    window.MCM = { init, t, number, day, classes, time };
})();
