import { LightningElement, track, api } from 'lwc';

export default class ContactUs2 extends LightningElement {

    @api title = 'Contact Us';

    @track formData = {
        firstName     : '',
        lastName      : '',
        email         : '',
        phone         : '',
        subject       : '',
        message       : '',
        insuranceType : '',
        contactMethod : 'email'
    };

    @track isSubmitting  = false;
    @track showSuccess   = false;
    @track showError     = false;
    @track errorMessage  = '';
    @track consentGiven  = false;

    /* ── Insurance type buttons ───────────────────────────────── */
    get insuranceTypes() {
        return [
            { value: 'auto',     label: 'Auto',      icon: '🚗' },
            { value: 'home',     label: 'Home',      icon: '🏠' },
            { value: 'health',   label: 'Health',    icon: '❤️' },
            { value: 'travel',   label: 'Travel',    icon: '✈️' },
            { value: 'business', label: 'Business',  icon: '🏢' },
            { value: 'other',    label: 'Other',     icon: '📋' }
        ].map(t => ({
            ...t,
            cssClass: this.formData.insuranceType === t.value
                ? 'cu2-type-btn cu2-type-btn-active'
                : 'cu2-type-btn'
        }));
    }

    /* ── Computed ─────────────────────────────────────────────── */
    get charCount() {
        return (this.formData.message || '').length;
    }

    get consentBoxClass() {
        return this.consentGiven
            ? 'cu2-consent-box cu2-consent-box-on'
            : 'cu2-consent-box';
    }

    /* ── Handlers ─────────────────────────────────────────────── */
    handleInput(event) {
        const { name, value } = event.target;
        if (name === 'message' && value.length > 500) {
            this.formData = { ...this.formData, message: value.slice(0, 500) };
            event.target.value = this.formData.message;
            return;
        }
        this.formData = { ...this.formData, [name]: value };
    }

    handleTypeSelect(event) {
        const val = event.currentTarget.dataset.value;
        this.formData = { ...this.formData, insuranceType: val };
    }

    toggleConsent() {
        this.consentGiven = !this.consentGiven;
    }

    async handleSubmit(event) {
        event.preventDefault();

        this.showSuccess = false;
        this.showError   = false;

        if (!this.consentGiven) {
            this.showError    = true;
            this.errorMessage = 'Please accept the Privacy Policy before submitting.';
            return;
        }

        this.isSubmitting = true;

        try {
            /* ── Swap this for your real Apex call ──────────────────────
               import sendContactEmail from '@salesforce/apex/ContactController.sendEmail';
               await sendContactEmail({ data: JSON.stringify(this.formData) });
            ─────────────────────────────────────────────────────────── */
            await this._simulate();

            this.showSuccess = true;
            this._reset();

        } catch (err) {
            this.showError    = true;
            this.errorMessage = err.body?.message
                ?? err.message
                ?? 'An error occurred. Please try again or call us directly.';
        } finally {
            this.isSubmitting = false;
        }
    }

    openMap(event) {
        event.preventDefault();
        window.open(
            'https://www.google.com/maps/search/Boulevard+Mohammed+V+Casablanca+Maroc',
            '_blank'
        );
    }

    /* ── Helpers ──────────────────────────────────────────────── */
    _reset() {
        this.formData = {
            firstName     : '',
            lastName      : '',
            email         : '',
            phone         : '',
            subject       : '',
            message       : '',
            insuranceType : '',
            contactMethod : 'email'
        };
        this.consentGiven = false;
        const form = this.template.querySelector('.cu2-form');
        if (form) form.reset();
    }

    _simulate() {
        return new Promise(resolve => setTimeout(resolve, 1500));
    }
}