const publicationDateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function publicationDate(record: { year: number; publishedOn?: string }) {
  return record.publishedOn ? publicationDateFormat.format(new Date(record.publishedOn)) : record.year;
}
