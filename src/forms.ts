/**
 * Every form on the site. `Form.astro` renders these and `src/worker/index.ts`
 * checks submissions against the same definitions, so the two cannot drift.
 */
export interface Field {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'tel' | 'textarea' | 'select' | 'checks';
  required?: boolean;
  /** Half width on larger screens. */
  half?: boolean;
  placeholder?: string;
  autocomplete?: string;
  options?: string[];
}
export interface FormDef {
  /** Starts the email subject, so requests for help stand out in the inbox. */
  subject: string;
  /** Field whose answer completes the subject line. */
  subjectField: string;
  urgent?: boolean;
  button: string;
  /** Shown once the message has been sent. */
  success: string;
  fields: Field[];
}

const name: Field = { name: 'name', label: 'Your name', required: true, half: true, autocomplete: 'name' };
const email: Field = { name: 'email', label: 'Email', type: 'email', required: true, half: true, autocomplete: 'email' };
const phone: Field = { name: 'phone', label: 'Phone', type: 'tel', half: true, autocomplete: 'tel' };
const list: Field[] = [{ ...name, label: 'Name', required: false }, email];

export const FORMS = {
  help: {
    subject: '[HELP REQUEST]',
    subjectField: 'location',
    urgent: true,
    button: 'Send request',
    success: 'We have your request. Someone will contact you at the number you gave. If you are in immediate danger, call 911.',
    fields: [
      name,
      { ...phone, required: true },
      { ...email, required: false, half: false },
      { name: 'location', label: 'Where are you?', required: true, placeholder: 'City, or street and ZIP' },
      {
        name: 'needs', label: 'What do you need?', type: 'checks', required: true,
        options: [
          'Somewhere safe to stay', 'Transportation or evacuation help',
          'Roof or property documentation', 'Cleanup or debris removal',
          'Emergency repairs', 'Help with FEMA, SBA, or grants',
          'A wellness check on someone', 'Something else',
        ],
      },
      { name: 'people', label: 'How many people?', half: true },
      { name: 'pets', label: 'Any pets? How many, and what kind?', half: true, placeholder: 'e.g. two cats and a dog' },
      { name: 'details', label: 'Tell us what’s happening', type: 'textarea' },
    ],
  },
  volunteer: {
    subject: '[Volunteer]',
    subjectField: 'name',
    button: 'Sign me up',
    success: 'Thank you. We’ll be in touch when something fits.',
    fields: [
      name, email, phone,
      { name: 'area', label: 'Where in Florida?', half: true },
      {
        name: 'interests', label: 'What would you like to help with?', type: 'checks',
        options: ['Storm hotline', 'Supply drives', 'Documentation support', 'Cleanup crews', 'Events', 'Ambassador'],
      },
      { name: 'skills', label: 'What are you good at, and when are you available?', type: 'textarea' },
    ],
  },
  partner: {
    subject: '[Partner]',
    subjectField: 'organization',
    button: 'Send',
    success: 'Thank you. One of us will follow up with you.',
    fields: [
      { name: 'organization', label: 'Organization', required: true, half: true, autocomplete: 'organization' },
      {
        name: 'kind', label: 'What kind?', type: 'select', half: true,
        options: ['Church or congregation', 'Food pantry', 'School', 'Clinic or health center', 'Senior center', 'Neighborhood or community group', 'Other'],
      },
      name,
      { name: 'role', label: 'Your role', half: true, placeholder: 'Pastor, director, volunteer coordinator…' },
      email, phone,
      { name: 'location', label: 'City and county', required: true, half: true, placeholder: 'e.g. Tampa, Hillsborough County' },
      { name: 'reach', label: 'Roughly how many people do you serve?', half: true, placeholder: 'A rough number is fine' },
      {
        name: 'needs', label: 'What do people in your community most often need?', type: 'checks',
        options: [
          'Roof or property damage documentation', 'Help understanding insurance paperwork or next steps',
          'FEMA, SBA, or local aid navigation', 'Phone or data plans',
          'Charging and internet after an outage', 'Transportation or evacuation help',
          'Pet-friendly lodging options', 'Not sure yet—we’d like to talk',
        ],
      },
      { name: 'languages', label: 'What languages are spoken in your community?', placeholder: 'e.g. Spanish, Haitian Creole, Portuguese' },
      { name: 'details', label: 'Anything else we should know?', type: 'textarea' },
    ],
  },
  newsletter: {
    subject: '[Newsletter signup]',
    subjectField: 'email',
    button: 'Join the list',
    success: 'You’re on the list. We’ll write no more than once a month.',
    fields: list,
  },
  lanterns: {
    subject: '[Lanterns of Hope list]',
    subjectField: 'email',
    button: 'Tell me when it’s back',
    success: 'You’re on the list. We’ll write when there’s news about the light show.',
    fields: list,
  },
} satisfies Record<string, FormDef>;

export type FormId = keyof typeof FORMS;
export const HONEYPOT = 'website';
export const MAX_FIELD = 5000;
