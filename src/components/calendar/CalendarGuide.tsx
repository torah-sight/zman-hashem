import {ScopedAntiHookComponent} from '@react-carburetor/core';
import {calendar, RULE} from '@torah-sight/zman-hashem';
import type {JSX} from 'react';
import {dateLabel} from '@/calendar/dateLabel';
import {YearPatterns} from '@/components/calendar/YearPatterns';
import {InfoDialog} from '@/components/controls/InfoDialog';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {yearToken} from '@/stores/calendar/yearToken';
import {localeToken} from '@/stores/locale/localeToken';

/** Plain-text notation for the date algorithm in the TypeScript library. */
const dates = `startYear = endYear − 1
millennia(year) = year / 1000
solar(year) = 0.79 + 243.06 × millennia(year)
            − 0.047 × millennia(year)²
            − 0.008 × millennia(year)³

whole(year) = floor(solar(year))
leapDay = whole(endYear) − whole(startYear)
yearDays = 365 + leapDay
start = 21.12.2025 + 365 × (startYear − 2025)
      + whole(startYear) − whole(2025)

phase = solar(startYear) − whole(startYear)
initialParts = floor(22 × phase)
longCount(0) = 0
longCount(1) = leapDay
longCount(month) = floor((initialParts + 7 × month) / 22)   [2…12]
longCount(13) = 4 + leapDay
monthDays = 27 + longCount(month) − longCount(month − 1)`;

/** The fitted classifier selects a sector, not a physical longitude. */
const zodiac = `yearScale = (startYear − 1240) / 5000
longitude = 253.058 + 662922.69 × yearScale
          − 18.328 × yearScale² − 14.745 × yearScale³
          + yearScale⁴ + 2 × yearScale⁵
anomaly = 95 + 459471.5 × yearScale + 7 × yearScale² − 15 × yearScale³
latitudeAngle = 200 + 759608 × yearScale

turns(angle) = floor((angle + 180) / 360)
phase(angle) = (angle − 360 × turns(angle)) / 180
arc(angle) = 4 × phase(angle) × (1 − abs(phase(angle)))
wave(angle) = arc(angle) × (0.79 + 0.21 × abs(arc(angle)))

score = longitude + 6.273 × wave(anomaly)
      + 1.32 × wave(anomaly − 2 × longitude)
      − 0.72 × wave(2 × longitude)
      + 0.198 × wave(2 × anomaly)
      − 0.12 × wave(2 × latitudeAngle)
sector = score − 360 × floor(score / 360)
signIndex = floor(sector / 30)`;

/**
 * Keep each topic independently expandable.
 *
 * @param chapters - localized headings and paragraphs
 */
function historySections(chapters: readonly (readonly [string, ...string[]])[]): JSX.Element[] {
    const sections: JSX.Element[] = [];

    for (const [heading, ...paragraphs] of chapters) {
        const body: JSX.Element[] = [];

        for (const paragraph of paragraphs) {
            body.push(<p key={paragraph}>{paragraph}</p>);
        }

        sections.push(
            <details key={heading} className="guide-chapter">
                <summary className="chapter-summary">{heading}</summary>
                <div className="chapter-body">{body}</div>
            </details>,
        );
    }

    return sections;
}

/**
 * Use the same cycle as the month cards, including the end-year convention.
 *
 * @param endYear - year on the calendar controls
 * @param locale - active language
 */
function example(endYear: number, locale: keyof typeof DICTIONARIES): JSX.Element {
    const cycle = calendar(endYear);
    const {guide, calendar: labels} = DICTIONARIES[locale];
    const longMonths: number[] = [];

    for (const month of cycle.months) {
        if (month.length > RULE.shortDays) longMonths.push(month.month);
    }

    return (
        <section className="guide-example">
            <h3 className="guide-heading">{guide.example} · {labels.signs[cycle.sign]} · {endYear}</h3>
            <p><bdi dir="ltr">{dateLabel(cycle.start)} – {dateLabel(cycle.next - 1)}</bdi></p>
            <p>
                {cycle.next - cycle.start} {labels.days} · {guide.longMonths}:{' '}
                <bdi dir="ltr">{longMonths.join(', ')}</bdi>
            </p>
        </section>
    );
}

/** Calendar history, year patterns and formulas in a dedicated dialog. */
export class CalendarGuide extends ScopedAntiHookComponent {
    /** Render the narrative first and the optional formulas last. */
    public override render() {
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        const {endYear} = this.useCarburetor(this.scoped(yearToken));
        const {guide} = DICTIONARIES[locale];

        return (
            <InfoDialog id="calendar-guide" title={guide.title}>
                <p className="guide-intro">{guide.introduction}</p>
                {historySections(guide.chapters)}
                {example(endYear, locale)}
                <details className="guide-chapter">
                    <summary className="chapter-summary">{guide.patterns} · {guide.nearby}</summary>
                    <YearPatterns />
                </details>
                <details className="guide-chapter">
                    <summary className="chapter-summary">{guide.formulas}</summary>
                    <p>{guide.notation}</p>
                    <h3 className="guide-heading">{guide.dates}</h3>
                    <pre className="guide-code" dir="ltr">{dates}</pre>
                    <h3 className="guide-heading">{guide.zodiac}</h3>
                    <p>{guide.sectors}</p>
                    <pre className="guide-code" dir="ltr">{zodiac}</pre>
                </details>
            </InfoDialog>
        );
    }
}
