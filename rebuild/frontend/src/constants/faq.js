import { faqCategories, faqItems, featuredFaqIds } from "../data/faqData.js";

const publishedItems = faqItems.filter(({ published }) => published);

export const FAQ_CATEGORIES = faqCategories.map(({ id, label, title }) => ({
  id,
  label,
  sections: [{
    id,
    title,
    questions: id === "featured"
      ? featuredFaqIds.map((questionId) => publishedItems.find(({ id: itemId }) => itemId === questionId)).filter(Boolean)
      : publishedItems.filter(({ category }) => category === id),
  }],
}));
