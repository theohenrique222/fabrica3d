import type { Metadata } from "next";
import { SITE_DESCRIPTION, SITE_NAME } from "@/src/constants/site";

export const siteMetadata: Metadata = {
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
};
