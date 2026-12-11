export type Quote = {
  text: string;
  author: string;
};

export const quotes: Quote[] = [
  {
    text: "Well done is better than well said.",
    author: "Benjamin Franklin",
  },
  {
    text: "Lost time is never found again.",
    author: "Benjamin Franklin",
  },
  {
    text: "Energy and persistence conquer all things.",
    author: "Benjamin Franklin",
  },
  {
    text: "Well begun is half done.",
    author: "Aristotle",
  },
  {
    text: "Knowing yourself is the beginning of all wisdom.",
    author: "Aristotle",
  },
  {
    text: "It is not enough to have a good mind; the main thing is to use it well.",
    author: "René Descartes",
  },
  {
    text: "Fortune favors the bold.",
    author: "Latin Proverb",
  },
  {
    text: "Never leave that till tomorrow which you can do today.",
    author: "Benjamin Franklin",
  },
  {
    text: "Knowing is not enough; we must apply. Willing is not enough; we must do.",
    author: "Johann Wolfgang von Goethe",
  },
  {
    text: "Great things are done by a series of small things brought together.",
    author: "Vincent van Gogh",
  },
];

export function randomQuote(): Quote {
  return quotes[Math.floor(Math.random() * quotes.length)];
}
