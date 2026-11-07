// const getCategories = () => {
//   return [
//     'entreprise',
//     'shop',
//     'photo',
//     'music',
//     'design',
//     'restaurant',
//     'hotel',
//     'event',
//     'blog',
//     'beauty',
//     'resume',
//     'other'
//   ]
// }

// const getTemplatesByCategory = (category) => {
//   let templatesByCategories = this.getTemplatesByCategories()
//   return templatesByCategories[category]
// }

const getTemplates = (): Record<
  string,
  { type: string; categories: string[] }
> => ({
  'artistic-blog': {
    type: 'wordpress',
    categories: ['blog']
  },
  'blackdigital-fashion': {
    type: 'custom',
    categories: ['shop', 'beauty', 'other']
  },
  bluestreet: {
    type: 'wordpress',
    categories: ['entreprise']
  },
  darkbiz: {
    type: 'wordpress',
    categories: ['entreprise', 'other']
  },
  'dark-press': {
    type: 'wordpress',
    categories: ['event', 'blog', 'other']
  },
  interiorpress: {
    type: 'wordpress',
    categories: [
      'entreprise',
      'shop',
      'photo',
      'design',
      'restaurant',
      'hotel',
      'beauty',
      'other'
    ]
  },
  jetblack: {
    type: 'wordpress',
    categories: ['entreprise', 'other']
  },
  koromo: {
    type: 'wordpress',
    categories: ['event', 'blog']
  },
  musicfocus: {
    type: 'wordpress',
    categories: ['music']
  },
  'rock-band': {
    type: 'wordpress',
    categories: ['music']
  },
  'signify-dark': {
    type: 'wordpress',
    categories: ['entreprise', 'blog']
  },
  'signify-photography': {
    type: 'wordpress',
    categories: ['photo']
  },
  tracks: {
    type: 'wordpress',
    categories: ['photo', 'blog']
  },
  'vip-business-dark': {
    type: 'wordpress',
    categories: ['entreprise', 'other']
  }
})

export const getTemplatesByCategories = () => {
  const templates = getTemplates()
  const res: Record<string, string[]> = {}
  for (const slug in templates) {
    for (const cat in templates[slug].categories) {
      const catName = templates[slug].categories[cat]
      if (catName in res) {
        res[catName].push(slug)
      } else {
        res[catName] = [slug]
      }
    }
  }
  return res
}
// getPluginsByTemplate(template) {
//     let plugins = {
//         shop: ["woocommerce", "wp-mail-smtp"],
//     };
//     let templates = this.getTemplates();
//     let categories = templates[template].categories;
//     let res = [];
//     for (var category in categories) {
//         var categoryName = categories[category];
//         if (categoryName in plugins) {
//             for (var index in plugins[categoryName]) {
//                 var plugin = plugins[categoryName][index];
//                 res.push(plugin);
//             }
//         }
//     }
//     return res;
// }
