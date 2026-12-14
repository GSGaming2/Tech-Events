import {Schema, model, models, type Model} from 'mongoose';

export interface IEvent {
    title: string;
    slug: string;
    description: string;
    overview: string;
    image: string;
    venue: string;
    location: string;
    date: string;
    time: string;
    mode: string;
    audience: string;
    agenda: string[];
    organizer: string;
    tags: string[];
    createdAt: Date;
    updatedAt: Date;
}

const nonEmptyString = {
    validator: (value: string): boolean => typeof value === 'string' && value.trim().length > 0,
    message: 'Field must not be empty.',
};

const nonEmptyStringArray = {
    validator: (value: string[]): boolean =>
        Array.isArray(value) &&
        value.length > 0 &&
        value.every((item) => typeof item === 'string' && item.trim().length > 0),
    message: 'Array must contain at least one non-empty string.',
};

/** Converts a title into a URL-friendly slug. */
function slugify(title: string): string {
    return title
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, '') // Remove non-alphanumeric characters.
        .replace(/\s+/g, '-') // Replace whitespace with hyphens.
        .replace(/-+/g, '-') // Collapse consecutive hyphens.
        .replace(/^-|-$/g, ''); // Trim leading/trailing hyphens.
}

/** Normalizes a date string to ISO 8601 date format (YYYY-MM-DD). */
function normalizeDate(date: string): string {
    const parsed = new Date(date);
    if (Number.isNaN(parsed.getTime())) {
        throw new Error('Invalid date format. Provide a valid date string.');
    }
    return parsed.toISOString().slice(0, 10);
}

/** Normalizes time to 24-hour HH:mm format for consistent storage. */
function normalizeTime(time: string): string {
    const trimmed = time.trim();
    const match24 = trimmed.match(/^([01]?\d|2[0-3]):([0-5]\d)(?::[0-5]\d)?$/);
    if (match24) {
        return `${match24[1].padStart(2, '0')}:${match24[2]}`;
    }

    const match12 = trimmed.match(/^(0?\d|1[0-2]):([0-5]\d)(?::[0-5]\d)?\s*(AM|PM)$/i);
    if (match12) {
        let hours = Number.parseInt(match12[1], 10);
        const minutes = match12[2];
        const period = match12[4].toUpperCase();
        if (period === 'AM' && hours === 12) hours = 0;
        if (period === 'PM' && hours !== 12) hours += 12;
        return `${hours.toString().padStart(2, '0')}:${minutes}`;
    }

    throw new Error('Invalid time format. Use HH:mm or h:mm AM/PM.');
}

const eventSchema = new Schema<IEvent>(
    {
        title: {type: String, required: [true, 'Title is required.'], trim: true, validate: nonEmptyString},
        slug: {type: String, unique: true, lowercase: true, trim: true},
        description: {type: String, required: [true, 'Description is required.'], trim: true, validate: nonEmptyString},
        overview: {type: String, required: [true, 'Overview is required.'], trim: true, validate: nonEmptyString},
        image: {type: String, required: [true, 'Image is required.'], trim: true, validate: nonEmptyString},
        venue: {type: String, required: [true, 'Venue is required.'], trim: true, validate: nonEmptyString},
        location: {type: String, required: [true, 'Location is required.'], trim: true, validate: nonEmptyString},
        date: {type: String, required: [true, 'Date is required.'], trim: true, validate: nonEmptyString},
        time: {type: String, required: [true, 'Time is required.'], trim: true, validate: nonEmptyString},
        mode: {type: String, required: [true, 'Mode is required.'], trim: true, validate: nonEmptyString},
        audience: {type: String, required: [true, 'Audience is required.'], trim: true, validate: nonEmptyString},
        agenda: {type: [String], required: [true, 'Agenda is required.'], validate: nonEmptyStringArray},
        organizer: {type: String, required: [true, 'Organizer is required.'], trim: true, validate: nonEmptyString},
        tags: {type: [String], required: [true, 'Tags are required.'], validate: nonEmptyStringArray},
    },
    {
        timestamps: true, // Automatically manages createdAt and updatedAt.
        strict: true,
    }
);

// Unique index for fast lookups and slug collision prevention.
eventSchema.index({slug: 1}, {unique: true});

// Pre-save hook: generate slug from title (only when changed) and normalize date/time.
eventSchema.pre('save', function () {
    // Generate a URL-friendly slug only when the title is new or modified.
    if (this.isModified('title') || !this.slug) {
        this.slug = slugify(this.title);
        if (!this.slug) {
            throw new Error('Title must contain valid characters for slug generation.');
        }
    }

    // Normalize date to ISO (YYYY-MM-DD) and time to 24-hour HH:mm for consistency.
    if (this.isModified('date')) {
        this.date = normalizeDate(this.date);
    }

    if (this.isModified('time')) {
        this.time = normalizeTime(this.time);
    }
});

// Reuse existing model in development to prevent OverwriteModelError during hot reloads.
export const Event: Model<IEvent> = models.Event ?? model<IEvent>('Event', eventSchema);
