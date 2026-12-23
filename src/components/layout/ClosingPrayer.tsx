import {ScopedAntiHookComponent} from '@react-carburetor/core';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {localeToken} from '@/stores/locale/localeToken';

/** Close each page with the same prayer. */
export class ClosingPrayer extends ScopedAntiHookComponent {
    /** Show a translation only outside the Hebrew edition. */
    public override render() {
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        const {story} = DICTIONARIES[locale];

        return (
            <div className="reading-page">
                <blockquote className="story-prayer">
                    <p className="passport-name" dir="rtl" lang="he">לְעוֹלָם רַחֲמָיו עַל כֻּלָּם</p>
                    {locale !== 'he' && <p>{story.prayer}</p>}
                    <p>{story.amen}</p>
                </blockquote>
            </div>
        );
    }
}
