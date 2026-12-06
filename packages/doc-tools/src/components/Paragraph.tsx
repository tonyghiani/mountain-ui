import mnt from "react-mnt";

import { Text } from "./Text";

export const Paragraph = mnt(Text).params({ as: "p" })``;

Paragraph.displayName = "Paragraph";
