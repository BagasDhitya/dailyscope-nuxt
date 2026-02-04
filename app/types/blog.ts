export type BlogCategory = "health" | "business" | "sports" | "entertainment";

export type BlogCardProps = {
  id: string;
  title: string;
  image: string;
  content: string;
  category: BlogCategory;
};
