interface ArticleCardProps {
  article: {
    title: string;
    descriptions: string;
  };
}

export default function ArticleCard({ article }: ArticleCardProps) {
  return (
    <div>
      <h2>{article.title}</h2>
      <p>{article.descriptions}</p>
    </div>
  );
}
