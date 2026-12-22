import {ScopedAntiHookComponent} from '@react-carburetor/core';
import type {ReactNode} from 'react';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {fromSiteRoot} from '@/routing/fromSiteRoot';
import {localeToken} from '@/stores/locale/localeToken';

/** Props of {@link SiteFooter}. */
export interface ISiteFooterProps {
    /** Page-specific lines under the note, e.g. the licence. */
    readonly children?: ReactNode;
}

/** Bottom bar with a short note and an optional page slot. */
export class SiteFooter extends ScopedAntiHookComponent<ISiteFooterProps> {
    /** Renders the footer. */
    public override render() {
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        const labels = DICTIONARIES[locale];

        return (
            <footer className="site-footer">
                <p>{labels.footer}</p>
                <p>{labels.software}: <a href={fromSiteRoot('licenses/MIT.txt')}>MIT</a>
                    {' / '}<a href={fromSiteRoot('licenses/Apache-2.0.txt')}>Apache-2.0</a></p>
                <p>{labels.materials}: <a href={fromSiteRoot('licenses/CC-BY-4.0.txt')}>CC BY 4.0</a>
                    {' · '}<bdi dir="ltr">© 2026 Zman HaShem contributors</bdi></p>
                <a className="repository-link" href="https://github.com/torah-sight/zman-hashem" dir="ltr">
                    GitHub · torah-sight/zman-hashem ↗
                </a>
                {this.props.children}
            </footer>
        );
    }
}
