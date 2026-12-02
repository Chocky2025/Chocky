import { defineField, defineType } from 'sanity'

export const productType = defineType({
  name: 'product',
  title: 'Prenda',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Nombre de la prenda',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'URL amigable (Slug)',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'gender',
      title: 'Línea / Género',
      type: 'string',
      options: {
        list: [
          { title: 'Hombre', value: 'hombre' },
          { title: 'Mujer', value: 'mujer' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Categoría',
      type: 'string',
      options: {
        list: [
          { title: 'Suéter / Chaquetas', value: 'sueter-chaquetas' },
          { title: 'Hoodie', value: 'hoodie' },
          { title: 'Franelas', value: 'franelas' },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'price',
      title: 'Precio ($ USD)',
      type: 'number',
      validation: (Rule) => Rule.required().positive(),
    }),
    defineField({
      name: 'badge',
      title: 'Etiqueta de prenda',
      type: 'string',
      options: {
        list: [
          { title: 'Ninguna', value: 'none' },
          { title: 'Nuevo / Drop', value: 'new' },
          { title: 'Agotado', value: 'soldout' },
        ],
        layout: 'radio',
      },
      initialValue: 'none',
    }),
    defineField({
      name: 'dropLabel',
      title: 'Etiqueta de Drop / Colección (opcional)',
      type: 'string',
      description: 'Ej. DROP 01 · ARCHIVE',
    }),
    defineField({
      name: 'images',
      title: 'Fotos de la prenda (portada y puesta / lookbook)',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
    }),
    defineField({
      name: 'colorVariants',
      title: 'Colores disponibles',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'colorName',
              title: 'Nombre del color',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'hex',
              title: 'Color HEX (opcional, ej: #111111)',
              type: 'string',
            }),
            defineField({
              name: 'image',
              title: 'Foto de este color',
              type: 'image',
              options: { hotspot: true },
            }),
          ],
          preview: {
            select: {
              title: 'colorName',
              subtitle: 'hex',
              media: 'image',
            },
          },
        },
      ],
    }),
    defineField({
      name: 'sizes',
      title: 'Tallas disponibles',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        list: [
          { title: 'S', value: 'S' },
          { title: 'M', value: 'M' },
          { title: 'L', value: 'L' },
          { title: 'XL', value: 'XL' },
        ],
      },
    }),
    defineField({
      name: 'description',
      title: 'Descripción',
      type: 'text',
    }),
  ],
})