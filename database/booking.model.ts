import { Schema, model, models, type Model, Types } from 'mongoose';
import { Event } from './event.model';

export interface IBooking {
  eventId: Types.ObjectId;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const bookingSchema = new Schema<IBooking>(
  {
    eventId: {
      type: Schema.Types.ObjectId,
      ref: 'Event',
      required: [true, 'Event ID is required.'],
    },
    email: {
      type: String,
      required: [true, 'Email is required.'],
      trim: true,
      lowercase: true,
      validate: {
        validator: (value: string): boolean => emailPattern.test(value),
        message: 'Email must be a valid email address.',
      },
    },
  },
  {
    timestamps: true, // Automatically manages createdAt and updatedAt.
    strict: true,
  }
);

// Index eventId to speed up lookups by referenced event.
bookingSchema.index({ eventId: 1 });

// Validate referenced event exists before saving to prevent orphaned bookings.
bookingSchema.pre('save', async function () {
  const eventExists = await Event.exists({ _id: this.eventId });
  if (!eventExists) {
    throw new Error('Cannot create booking: referenced event does not exist.');
  }
});

// Reuse existing model in development to prevent OverwriteModelError during hot reloads.
export const Booking: Model<IBooking> =
  models.Booking ?? model<IBooking>('Booking', bookingSchema);
