#!/usr/bin/env node
'use strict';

/**
 * סקריפט יצירת קטגוריות ראשוניות לפורום
 * הרץ: cd nodebb && node ../scripts/create-categories.js
 */

const nconf  = require('nconf');
const path   = require('path');

nconf.file({ file: path.join(__dirname, '../nodebb/config.json') });
nconf.defaults({ base_dir: path.join(__dirname, '../nodebb') });

const db          = require('../nodebb/src/database');
const Categories  = require('../nodebb/src/categories');
const Groups      = require('../nodebb/src/groups');

const CATEGORIES = [
  {
    name: 'קהילה ודיונים כלליים',
    description: 'שיחות חופשיות על כל נושא – ברוכים הבאים!',
    icon: 'fa-comments',
    bgColor: '#eff6ff',
    color: '#2563eb',
    order: 1,
    slug: 'general',
    children: [
      { name: 'היכרויות', description: 'ספר לנו מי אתה!', icon: 'fa-hand-wave', order: 1 },
      { name: 'שיחות כלליות', description: 'כל מה שלא מתאים לאף קטגוריה אחרת', icon: 'fa-message', order: 2 },
    ]
  },
  {
    name: 'שאלות ותשובות',
    description: 'שאל כל שאלה – הקהילה כאן לעזור',
    icon: 'fa-circle-question',
    bgColor: '#ecfdf5',
    color: '#059669',
    order: 2,
    slug: 'qa',
    children: []
  },
  {
    name: 'מחשבים וטכנולוגיה',
    description: 'חומרה, תוכנה, טיפים וטריקים טכנולוגיים',
    icon: 'fa-laptop',
    bgColor: '#f0fdf4',
    color: '#16a34a',
    order: 3,
    slug: 'tech',
    children: [
      { name: 'חומרה', description: 'מחשבים, מרכיבים, שדרוגים', icon: 'fa-microchip', order: 1 },
      { name: 'תוכנה ומערכות הפעלה', description: 'Windows, Linux, macOS', icon: 'fa-window-restore', order: 2 },
      { name: 'סייבר ואבטחה', description: 'הגנה על הפרטיות והאבטחה', icon: 'fa-shield-halved', order: 3 },
    ]
  },
  {
    name: 'בינה מלאכותית',
    description: 'ChatGPT, Gemini, Claude – כלי AI ועתיד הטכנולוגיה',
    icon: 'fa-robot',
    bgColor: '#f3f0ff',
    color: '#7c3aed',
    order: 4,
    slug: 'ai',
    children: [
      { name: 'כלי AI', description: 'כלים, מוצרים ופתרונות AI', icon: 'fa-wand-magic-sparkles', order: 1 },
      { name: 'פיתוח AI', description: 'API, מודלים, פרומפטים', icon: 'fa-code', order: 2 },
    ]
  },
  {
    name: 'תוכנות ואפליקציות',
    description: 'המלצות, ביקורות ועזרה עם אפליקציות',
    icon: 'fa-mobile-screen',
    bgColor: '#fffbeb',
    color: '#d97706',
    order: 5,
    slug: 'apps',
    children: []
  },
  {
    name: 'אינטרנט ואתרים',
    description: 'בניית אתרים, SEO, קידום ושיווק דיגיטלי',
    icon: 'fa-globe',
    bgColor: '#fff1f2',
    color: '#dc2626',
    order: 6,
    slug: 'web',
    children: [
      { name: 'פיתוח אתרים', description: 'HTML, CSS, JavaScript, WordPress', icon: 'fa-code', order: 1 },
      { name: 'SEO ושיווק', description: 'קידום אתרים ושיווק דיגיטלי', icon: 'fa-chart-line', order: 2 },
    ]
  },
  {
    name: 'מדריכים והדרכות',
    description: 'מדריכים מפורטים על כל נושא',
    icon: 'fa-book-open',
    bgColor: '#f0fdf4',
    color: '#16a34a',
    order: 7,
    slug: 'guides',
    children: []
  },
  {
    name: 'עסקים ויזמות',
    description: 'עצות לעסקים, יזמות, השקעות ופיננסים',
    icon: 'fa-briefcase',
    bgColor: '#fefce8',
    color: '#ca8a04',
    order: 8,
    slug: 'business',
    children: [
      { name: 'הקמת עסק', description: 'איך מתחילים, רישומים, חוקים', icon: 'fa-building', order: 1 },
      { name: 'שיווק ומכירות', description: 'אסטרטגיות שיווק ומכירה', icon: 'fa-bullhorn', order: 2 },
      { name: 'פרילנס', description: 'עבודה עצמאית ומרחוק', icon: 'fa-laptop-house', order: 3 },
    ]
  },
  {
    name: 'חדשות ועדכונים',
    description: 'עדכוני טכנולוגיה, חדשות וסקירות',
    icon: 'fa-newspaper',
    bgColor: '#eff6ff',
    color: '#2563eb',
    order: 9,
    slug: 'news',
    children: []
  },
  {
    name: 'עזרה ותמיכה',
    description: 'שאל, קבל עזרה, ועזור לאחרים',
    icon: 'fa-life-ring',
    bgColor: '#f3f0ff',
    color: '#7c3aed',
    order: 10,
    slug: 'help',
    children: []
  },
  {
    name: 'לוח מודעות',
    description: 'מכירה, קנייה, שירותים ומתנות',
    icon: 'fa-tags',
    bgColor: '#ecfdf5',
    color: '#059669',
    order: 11,
    slug: 'classifieds',
    children: [
      { name: 'מכירה', description: 'פריטים למכירה', icon: 'fa-tag', order: 1 },
      { name: 'דרושים', description: 'חיפוש עבודה ומציעים עבודה', icon: 'fa-user-tie', order: 2 },
      { name: 'שירותים', description: 'הצע את השירותים שלך', icon: 'fa-handshake', order: 3 },
    ]
  },
  {
    name: 'הצעות לשיפור הפורום',
    description: 'ספר לנו איך לשפר את הקהילה',
    icon: 'fa-lightbulb',
    bgColor: '#fefce8',
    color: '#ca8a04',
    order: 12,
    slug: 'feedback',
    children: []
  },
  {
    name: 'סיפורים וחוויות',
    description: 'שתף חוויות, סיפורים מעניינים ורגעים בלתי נשכחים',
    icon: 'fa-star',
    bgColor: '#fff1f2',
    color: '#dc2626',
    order: 13,
    slug: 'stories',
    children: []
  },
  {
    name: 'פנאי ותחביבים',
    description: 'ספרים, בישול, טיולים, צילום וכל מה שאתה אוהב',
    icon: 'fa-heart',
    bgColor: '#fdf2f8',
    color: '#9d174d',
    order: 14,
    slug: 'hobbies',
    children: [
      { name: 'טיולים ונסיעות', description: 'המלצות מקומות ועצות למטיילים', icon: 'fa-plane', order: 1 },
      { name: 'אוכל ובישול', description: 'מתכונים, מסעדות, אוכל', icon: 'fa-utensils', order: 2 },
      { name: 'ספרים וקריאה', description: 'המלצות וביקורות ספרים', icon: 'fa-book', order: 3 },
    ]
  },
];

async function createCategories() {
  console.log('\n========================================');
  console.log('  יוצר קטגוריות ראשוניות לפורום...');
  console.log('========================================\n');

  await db.init();

  for (const cat of CATEGORIES) {
    try {
      const { children, ...catData } = cat;
      const created = await Categories.create({
        ...catData,
        parentCid: 0,
      });
      console.log(`✓ קטגוריה: ${cat.name} (ID: ${created.cid})`);

      // תת-קטגוריות
      for (const child of (children || [])) {
        const childCreated = await Categories.create({
          ...child,
          parentCid: created.cid,
          bgColor: catData.bgColor,
          color: catData.color,
        });
        console.log(`  ✓ תת-קטגוריה: ${child.name} (ID: ${childCreated.cid})`);
      }
    } catch (err) {
      console.error(`✗ שגיאה ביצירת: ${cat.name}`, err.message);
    }
  }

  console.log('\n========================================');
  console.log('  הקטגוריות נוצרו בהצלחה!');
  console.log('========================================\n');
  process.exit(0);
}

createCategories().catch(err => {
  console.error('שגיאה קריטית:', err);
  process.exit(1);
});
