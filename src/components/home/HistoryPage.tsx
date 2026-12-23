import {ScopedAntiHookComponent} from '@react-carburetor/core';
import type {JSX} from 'react';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import type {IDictionary} from '@/i18n/dictionary/IDictionary';
import {localeToken} from '@/stores/locale/localeToken';

/**
 * Keep the author's account in reading order.
 *
 * @param story - localized story and dedication
 */
function chapters(story: IDictionary['story']) {
    const sections: JSX.Element[] = [];

    for (const [heading, ...paragraphs] of story.chapters) {
        const body: JSX.Element[] = [];

        for (const text of paragraphs) body.push(<p key={text}>{text}</p>);

        sections.push(
            <section className="guide-chapter" key={heading}>
                <h2 className="chapter-summary">{heading}</h2>
                {body}
            </section>,
        );
    }

    return sections;
}

/** A standalone account of the calendar's origins. */
export class HistoryPage extends ScopedAntiHookComponent {
    /** Preserve Hebrew reading order in all editions. */
    public override render() {
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        const {story} = DICTIONARIES[locale];

        return (
            <article className="reading-page" id="calendar-history">
                <h1 className="hero-title">{story.title}</h1>
                <p className="hero-lead">{story.lead}</p>
                {chapters(story)}
                <blockquote className="story-prayer">
                    <p className="passport-name" dir="rtl" lang="he">לְעוֹלָם רַחֲמָיו עַל כֻּלָּם</p>
                    {locale !== 'he' && <p>{story.prayer}</p>}
                    <p>{story.amen}</p>
                </blockquote>
            </article>
        );
    }
}
