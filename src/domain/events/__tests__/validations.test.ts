import moment from 'moment-timezone';

import {
  EventParticipantsPerInvite,
  TicketSystem,
} from '../../api/generatedTypes/graphql';
import {
  validateEvent,
  validateTicketSystemEndTime,
  validateUrl,
} from '../validations';

describe('event field validations', () => {
  describe('validateEvent', () => {
    const validEvent = {
      translations: { FI: { name: 'Test event' } },
      organisationId: 'org-1',
      themePathIds: ['rhythm'],
      participantsPerInvite: EventParticipantsPerInvite.ChildAndGuardian,
      capacityPerOccurrence: 10,
    };

    it('should return an error object when the Finnish name is missing', () => {
      expect(validateEvent({ ...validEvent, translations: undefined })).toEqual(
        {
          'it-does-not-matter': {
            type: 'required',
            message: 'what-we-have-here',
          },
        }
      );
    });

    it('should return an empty object when the Finnish name, an organisation and a theme path exist', () => {
      expect(validateEvent(validEvent)).toEqual({});
    });

    it('should return an error for organisationId when none is selected', () => {
      expect(
        validateEvent({ ...validEvent, organisationId: undefined })
      ).toEqual({ organisationId: 'ra.validation.required' });
    });

    it('should return an error for themePathIds when none are selected', () => {
      expect(validateEvent({ ...validEvent, themePathIds: [] })).toEqual({
        themePathIds: 'ra.validation.required',
      });
    });

    it('should not require a theme path when it is optional', () => {
      expect(
        validateEvent(
          { ...validEvent, themePathIds: [] },
          { isThemePathOptional: true }
        )
      ).toEqual({});
    });

    it('should return error for past ticketSystem.endTime when isEditing is false for external ticket systems', () => {
      const pastEndTime = moment().subtract(1, 'day').toISOString();
      expect(
        validateEvent(
          {
            ...validEvent,
            ticketSystem: {
              type: TicketSystem.Ticketmaster,
              endTime: pastEndTime,
            },
          },
          { isEditing: false }
        )
      ).toEqual({
        ticketSystem: {
          endTime: 'events.fields.ticketSystemEndTime.pastErrorMessage',
        },
      });
    });

    it('should not return error for past ticketSystem.endTime when ticket system is internal', () => {
      const pastEndTime = moment().subtract(1, 'day').toISOString();
      expect(
        validateEvent(
          {
            ...validEvent,
            ticketSystem: {
              type: TicketSystem.Internal,
              endTime: pastEndTime,
            },
          },
          { isEditing: false }
        )
      ).toEqual({});
    });

    it('should not return error for past ticketSystem.endTime when isEditing is true', () => {
      const pastEndTime = moment().subtract(1, 'day').toISOString();
      expect(
        validateEvent(
          {
            ...validEvent,
            ticketSystem: {
              type: TicketSystem.Ticketmaster,
              endTime: pastEndTime,
            },
          },
          { isEditing: true }
        )
      ).toEqual({});
    });

    it('should not return error for future ticketSystem.endTime when isEditing is false', () => {
      const futureEndTime = moment().add(1, 'day').toISOString();
      expect(
        validateEvent(
          {
            ...validEvent,
            ticketSystem: {
              type: TicketSystem.Ticketmaster,
              endTime: futureEndTime,
            },
          },
          { isEditing: false }
        )
      ).toEqual({});
    });

    it('should return error for protocol-less ticketSystem.url on external events', () => {
      expect(
        validateEvent({
          ...validEvent,
          ticketSystem: {
            type: TicketSystem.Ticketmaster,
            url: 'www.google.com',
          },
        })
      ).toEqual({
        ticketSystem: {
          url: 'events.validationErrors.url',
        },
      });
    });

    it('should not return error for valid or empty ticketSystem.url on external events', () => {
      expect(
        validateEvent({
          ...validEvent,
          ticketSystem: {
            type: TicketSystem.Ticketmaster,
            url: 'https://example.com',
          },
        })
      ).toEqual({});

      expect(
        validateEvent({
          ...validEvent,
          ticketSystem: {
            type: TicketSystem.Ticketmaster,
            url: '',
          },
        })
      ).toEqual({});
    });

    it('should not return error for ticketSystem.url on internal events', () => {
      expect(
        validateEvent({
          ...validEvent,
          ticketSystem: {
            type: TicketSystem.Internal,
            url: 'www.google.com',
          },
        })
      ).toEqual({});
    });

    it('should return error when shortDescription exceeds 160 characters in any language', () => {
      const tooLong = 'a'.repeat(161);
      expect(
        validateEvent({
          ...validEvent,
          translations: {
            FI: { name: 'Test event', shortDescription: tooLong },
            EN: { shortDescription: tooLong },
          },
        })
      ).toEqual({
        translations: {
          FI: {
            shortDescription: {
              message: 'ra.validation.maxLength',
              args: { max: 160 },
            },
          },
          EN: {
            shortDescription: {
              message: 'ra.validation.maxLength',
              args: { max: 160 },
            },
          },
        },
      });
    });

    it('should allow shortDescription up to 160 characters', () => {
      expect(
        validateEvent({
          ...validEvent,
          translations: {
            FI: { name: 'Test event', shortDescription: 'a'.repeat(160) },
          },
        })
      ).toEqual({});
    });

    it('should require participantsPerInvite', () => {
      expect(
        validateEvent({ ...validEvent, participantsPerInvite: undefined })
      ).toEqual({
        participantsPerInvite: 'ra.validation.required',
      });
    });

    it('should validate duration is non-negative for internal events and ignore it for external events', () => {
      expect(validateEvent({ ...validEvent, duration: -1 })).toEqual({
        duration: { message: 'ra.validation.minValue', args: { min: 0 } },
      });
      expect(validateEvent({ ...validEvent, duration: 0 })).toEqual({});
      expect(validateEvent({ ...validEvent, duration: null })).toEqual({});
      expect(
        validateEvent({
          ...validEvent,
          duration: -1,
          ticketSystem: { type: TicketSystem.Ticketmaster },
        })
      ).toEqual({});
    });

    it('should require non-negative capacityPerOccurrence for internal events only', () => {
      expect(
        validateEvent({ ...validEvent, capacityPerOccurrence: undefined })
      ).toEqual({
        capacityPerOccurrence: 'ra.validation.required',
      });
      expect(
        validateEvent({ ...validEvent, capacityPerOccurrence: -1 })
      ).toEqual({
        capacityPerOccurrence: {
          message: 'ra.validation.minValue',
          args: { min: 0 },
        },
      });
      expect(
        validateEvent({ ...validEvent, capacityPerOccurrence: 0 })
      ).toEqual({});
      expect(
        validateEvent({
          ...validEvent,
          capacityPerOccurrence: undefined,
          ticketSystem: { type: TicketSystem.Ticketmaster },
        })
      ).toEqual({});
    });

    it('should require projectId only when isCopy is true', () => {
      expect(
        validateEvent({ ...validEvent, projectId: undefined }, { isCopy: true })
      ).toEqual({
        projectId: 'ra.validation.required',
      });
      expect(
        validateEvent(
          { ...validEvent, projectId: 'project-1' },
          { isCopy: true }
        )
      ).toEqual({});
      expect(
        validateEvent(
          { ...validEvent, projectId: undefined },
          { isCopy: false }
        )
      ).toEqual({});
    });
  });

  describe('validateTicketSystemEndTime', () => {
    it('returns error message when datetime is in the past', () => {
      const past = moment().subtract(1, 'hour').toISOString();
      expect(validateTicketSystemEndTime(past)).toBe(
        'events.fields.ticketSystemEndTime.pastErrorMessage'
      );
    });

    it('returns undefined when datetime is in the future', () => {
      const future = moment().add(1, 'hour').toISOString();
      expect(validateTicketSystemEndTime(future)).toBeUndefined();
    });

    it('returns undefined when value is null, undefined, or empty', () => {
      expect(validateTicketSystemEndTime(null)).toBeUndefined();
      expect(validateTicketSystemEndTime(undefined)).toBeUndefined();
      expect(validateTicketSystemEndTime('')).toBeUndefined();
    });
  });

  describe('validateUrl', () => {
    it('should return undefined for a valid HTTPS URL', () => {
      expect(validateUrl('https://example.com')).toEqual(undefined);
      expect(validateUrl('https://example.com/tickets')).toEqual(undefined);
    });

    it('should return undefined for empty, null, or undefined input', () => {
      expect(validateUrl(undefined)).toEqual(undefined);
      expect(validateUrl(null)).toEqual(undefined);
      expect(validateUrl('')).toEqual(undefined);
      expect(validateUrl('   ')).toEqual(undefined);
    });

    it('should return the error for an invalid or protocol-less URL', () => {
      expect(validateUrl('this-is-an-invalid-url')).toEqual(
        'events.validationErrors.url'
      );
      expect(validateUrl('www.google.com')).toEqual(
        'events.validationErrors.url'
      );
    });

    it('should return the error for a non-HTTPS protocol', () => {
      expect(validateUrl('http://example.com/tickets')).toEqual(
        'events.validationErrors.url'
      );
      expect(validateUrl('ftp://example.com')).toEqual(
        'events.validationErrors.url'
      );
    });
  });
});
