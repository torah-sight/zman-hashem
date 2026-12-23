import {sectionFromPath} from '@/routing/sectionFromPath';
import type {TSection} from '@/routing/TSection';

/** Local files can change only the fragment without a reload. */
export function addressSection(): TSection {
    const {protocol, hash, pathname} = window.location;
    const section = hash.split('/')[1];

    if (protocol === 'file:' && (section === 'calendar' || section === 'history' || section === 'guide')) {
        return section;
    }

    return sectionFromPath(pathname);
}
