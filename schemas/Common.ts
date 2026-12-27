import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'common',
  type: 'document',
  title: 'Common Application Assets',
  fields: [
    defineField({
      name: 'title',
      title: 'App Title',
      type: 'string',
    }),
    defineField({
      name: 'landingImage',
      title: 'Landing Image',
      description: 'Login screen background image',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({
      name: 'Logo',
      title: 'App Logo',
      description: 'Logo displayed on login screen',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({
      name: 'dummyProfile',
      title: 'Dummy Profile Picture',
      description: 'Used when user has no profile picture',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({
      name: 'striker',
      title: 'Striker Picture',
      description: 'Shown when selecting striker',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({
      name: 'nonStriker',
      title: 'Non-Striker Picture',
      description: 'Shown when selecting non-striker',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({
      name: 'bowler',
      title: 'Bolwer Picture',
      description: 'Shown when selecting bowler',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({
      name: 'mobileCountryCodes',
      title: 'Countries where a mobile number is required',
      description:
        'Dial codes such as +91. Players in these countries need a mobile number; everyone else uses email. Empty means India only.',
      type: 'array',
      of: [{type: 'string'}],
      validation: (rule) =>
        rule.unique().custom((codes) =>
          (codes ?? []).every((code) => /^\+[1-9]\d{0,3}$/.test(String(code)))
            ? true
            : 'Write each code with a plus sign, for example +91',
        ),
    }),
  ],
})
