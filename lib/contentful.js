import { createClient } from "contentful";

const accessToken = process.env.CONTENTFUL_CDA_KEY; // for drafts use CONTENTFUL_PREVIEW, for published use CONTENTFUL_DELIVERY
const space = process.env.CONTENTFUL_SPACE_ID;
const environment = process.env.CONTENTFUL_ENV; // e.g., "master"

export const client = createClient({
  space,
  accessToken,
  environment,
  host: "cdn.contentful.com", // or "preview.contentful.com" for drafts
});

export const getEntry = async (slug, contentType) => {
  try {
    const entry = await client.getEntries({
      "fields.slug[match]": slug,
      content_type: contentType,
      include: 8,
    });
    return entry;
  } catch (error) {
    console.error("Error fetching entry:", error);
    throw error;
  }
};

export const getEntries = async (contentType) => {
  try {
    const entries = await client.getEntries({
      content_type: contentType,
      include: 8,
    });
    return entries;
  } catch (error) {
    console.error("Error fetching entries:", error);
    throw error;
  }
};