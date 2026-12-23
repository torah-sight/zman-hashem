import type {TSection} from '@/routing/TSection';

/**
 * Resolve a document below any site root.
 *
 * @param path - browser pathname
 */
export function sectionFromPath(path: string): TSection {
    if (path.endsWith('/history.html')) return 'history';
    if (path.endsWith('/guide.html')) return 'guide';

    return 'calendar';
}
