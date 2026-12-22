import {ScopedAntiHookComponent, bind} from '@react-carburetor/core';
import {createRef, type MouseEvent, type ReactNode} from 'react';
import {DICTIONARIES} from '@/i18n/dictionary/DICTIONARIES';
import {localeToken} from '@/stores/locale/localeToken';

/** An independent, labelled dialog and its trigger. */
interface IInfoDialogProps {
    /** Stable element identifier. */
    readonly id: string;

    /** Localized button and title. */
    readonly title: string;

    /** Prerendered dialog body. */
    readonly children: ReactNode;
}

/** Native modal focus handling, Escape and return to the invoking button. */
export class InfoDialog extends ScopedAntiHookComponent<IInfoDialogProps> {
    /** One DOM reference per trigger. */
    private readonly dialog = createRef<HTMLDialogElement>();

    /** Open at the beginning even after reading a long article. */
    @bind
    protected open(): void {
        const dialog = this.dialog.current!;

        dialog.showModal();
        dialog.scrollTop = 0;
    }

    /**
     * The backdrop targets the dialog; content clicks stay inside.
     *
     * @param event - native dialog click
     */
    @bind
    protected dismiss(event: MouseEvent<HTMLDialogElement>): void {
        if (event.target === event.currentTarget) event.currentTarget.close();
    }

    /** Render controls outside the year selection form. */
    public override render() {
        const {locale} = this.useCarburetor(this.scoped(localeToken));
        const {id, title, children} = this.props;
        const heading = `${id}-title`;
        const close = DICTIONARIES[locale].dates.close;

        return (
            <>
                <button className="info-trigger" type="button" aria-haspopup="dialog" aria-controls={id}
                    onClick={this.open}>{title}</button>
                <dialog className="info-dialog" id={id} aria-labelledby={heading} ref={this.dialog}
                    onClick={this.dismiss}>
                    <DialogHeading title={title} heading={heading} close={close} />
                    <div className="info-content">{children}</div>
                </dialog>
            </>
        );
    }
}

/** Dialog title and close label. */
interface IHeadingProps {
    /** Accessible heading id. */
    readonly heading: string;
    /** Title text. */
    readonly title: string;
    /** Close action. */
    readonly close: string;
}

/** Keep the close control available while reading. */
class DialogHeading extends ScopedAntiHookComponent<IHeadingProps> {
    /** Native form submission closes the enclosing dialog. */
    public override render() {
        const {heading, title, close} = this.props;

        return (
            <form method="dialog" className="info-heading">
                <h2 className="guide-heading" id={heading}>{title}</h2>
                <button className="dialog-close" aria-label={close} title={close}>×</button>
            </form>
        );
    }
}
