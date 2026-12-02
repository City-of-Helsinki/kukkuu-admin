import { describe, it, expect } from 'vitest';

import { eventGroupsSchema, getEventGroupsSchema } from '../validations';

const validEventGroup = {
  translations: {
    FI: { name: 'Test group', shortDescription: 'Short', description: 'Desc' },
    SV: { name: '', shortDescription: '', description: '' },
    EN: { name: '', shortDescription: '', description: '' },
  },
};

describe('eventGroupsSchema', () => {
  it('validates a valid event group', async () => {
    await expect(
      eventGroupsSchema.validate(validEventGroup)
    ).resolves.toBeTruthy();
  });

  it('requires translations.FI.name', async () => {
    await expect(
      eventGroupsSchema.validate({
        ...validEventGroup,
        translations: {
          ...validEventGroup.translations,
          FI: { name: '' },
        },
      })
    ).rejects.toThrow('eventGroups.translations.FI.name.required');
  });

  it('rejects shortDescription longer than 140 characters with ra.validation.maxLength', async () => {
    await expect(
      eventGroupsSchema.validate({
        ...validEventGroup,
        translations: {
          ...validEventGroup.translations,
          FI: { name: 'Test group', shortDescription: 'a'.repeat(141) },
        },
      })
    ).rejects.toMatchObject({
      message: {
        message: 'ra.validation.maxLength',
        args: { max: 140 },
      },
    });
  });

  it('allows shortDescription up to 140 characters, empty, null, or undefined', async () => {
    for (const shortDescription of ['a'.repeat(140), '', null, undefined]) {
      await expect(
        eventGroupsSchema.validate({
          ...validEventGroup,
          translations: {
            ...validEventGroup.translations,
            FI: { name: 'Test group', shortDescription },
          },
        })
      ).resolves.toBeTruthy();
    }
  });

  it('requires projectId only when isCopy is true', async () => {
    const copySchema = getEventGroupsSchema({ isCopy: true });
    await expect(
      copySchema.validate({ ...validEventGroup, projectId: '' })
    ).rejects.toThrow('ra.validation.required');

    await expect(
      copySchema.validate({ ...validEventGroup, projectId: 'project-1' })
    ).resolves.toBeTruthy();

    await expect(
      getEventGroupsSchema({ isCopy: false }).validate({
        ...validEventGroup,
        projectId: '',
      })
    ).resolves.toBeTruthy();
  });
});
